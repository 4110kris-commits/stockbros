import { supabase } from "../lib/supabase";
import { getQuote } from "./useStocks";

export async function takeSnapshot(leagueId, userId, week) {
  try {
    const { data: member } = await supabase
      .from("league_members")
      .select("cash")
      .eq("league_id", leagueId)
      .eq("user_id", userId)
      .single();

    const { data: holdings } = await supabase
      .from("holdings")
      .select("*")
      .eq("league_id", leagueId)
      .eq("user_id", userId);

    let investedValue = 0;

    if (holdings && holdings.length > 0) {
      await Promise.all(
        holdings.map(async h => {
          const quote = await getQuote(h.ticker);
          const price = quote?.price ?? h.avg_cost;
          investedValue += price * h.shares;
        })
      );
    }

    const cash = member?.cash || 0;
    const portfolio_value = cash + investedValue;
    const starting = 100000;
    const return_pct = ((portfolio_value - starting) / starting) * 100;

    const { error } = await supabase.from("weekly_snapshots").insert({
      league_id: leagueId,
      user_id: userId,
      week,
      portfolio_value,
      cash,
      return_pct: parseFloat(return_pct.toFixed(2)),
    });

    if (error) throw error;
    return { portfolio_value, cash, return_pct };
  } catch (e) {
    console.error("Snapshot error:", e);
  }
}

export async function getSnapshots(leagueId, userId) {
  const { data } = await supabase
    .from("weekly_snapshots")
    .select("*")
    .eq("league_id", leagueId)
    .eq("user_id", userId)
    .order("week", { ascending: true });
  return data || [];
}

export async function getLeagueStandings(leagueId) {
  const { data: members } = await supabase
    .from("league_members")
    .select("*, profiles(username, avatar_initials)")
    .eq("league_id", leagueId);

  const { data: matchups } = await supabase
    .from("matchups")
    .select("*")
    .eq("league_id", leagueId);

  if (!members) return [];

  return members.map(m => {
    const wins = matchups?.filter(mx => mx.winner_id === m.user_id).length || 0;
    const losses = matchups?.filter(mx =>
      (mx.player1_id === m.user_id || mx.player2_id === m.user_id) && mx.winner_id !== m.user_id
    ).length || 0;
    return {
      id: m.user_id,
      name: m.profiles?.username || "Unknown",
      avatar: m.profiles?.avatar_initials || "??",
      record: `${wins}-${losses}`,
      cash: m.cash,
      wins,
      losses,
    };
  });
}

export async function processWeeklyMatchups(leagueId, week) {
  try {
    const { data: members } = await supabase
      .from("league_members")
      .select("user_id")
      .eq("league_id", leagueId);

    if (!members || members.length < 2) return;

    const { data: snapshots } = await supabase
      .from("weekly_snapshots")
      .select("*")
      .eq("league_id", leagueId)
      .eq("week", week);

    if (!snapshots || snapshots.length < 2) return;

    const shuffled = [...snapshots].sort(() => Math.random() - 0.5);
    for (let i = 0; i < shuffled.length - 1; i += 2) {
      const p1 = shuffled[i];
      const p2 = shuffled[i + 1];
      const winner_id = p1.return_pct >= p2.return_pct ? p1.user_id : p2.user_id;

      await supabase.from("matchups").insert({
        league_id: leagueId,
        week,
        player1_id: p1.user_id,
        player2_id: p2.user_id,
        winner_id,
        player1_return: p1.return_pct,
        player2_return: p2.return_pct,
      });
    }
  } catch (e) {
    console.error("Matchup error:", e);
  }
}
