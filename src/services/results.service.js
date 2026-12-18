const resultsRepository = require('../repositories/results.repository');

function rankPlayers(players) {
  const completed = players
    .filter((player) => player.completed)
    .sort((a, b) => b.score - a.score);

  let lastScore = null;
  let lastRank = 0;
  const ranked = completed.map((player, index) => {
    if (player.score !== lastScore) {
      lastRank = index + 1;
      lastScore = player.score;
    }
    return { ...player, rank: lastRank };
  });

  const unranked = players
    .filter((player) => !player.completed)
    .map((player) => ({ ...player, rank: null }));

  return [...ranked, ...unranked];
}

async function getFinishedGames(sinceDate) {
  return await resultsRepository.findFinishedGamePlayers(sinceDate);
}

async function listFinishedGames(sinceDate) {
  const rows = await resultsRepository.findFinishedGamePlayers(sinceDate);

  const games = new Map();
  for (const row of rows) {
    if (!games.has(row.session_code)) {
      games.set(row.session_code, {
        session_code: row.session_code,
        ended_at: new Date(row.ended_at).toISOString(),
        players: [],
      });
    }
    games.get(row.session_code).players.push({
      school_id: row.school_id,
      nickname: row.nickname,
      score: Number(row.score),
      completed: Boolean(row.completed),
    });
  }

  return [...games.values()].map((game) => {
    const players = rankPlayers(game.players);
    const podium = players
      .filter((player) => player.rank !== null && player.rank <= 3)
      .map(({ rank, school_id, nickname, score }) => ({ rank, school_id, nickname, score }));
    return { ...game, players, podium };
  });
}

module.exports = {
  rankPlayers,
  getFinishedGames,
  listFinishedGames
};
