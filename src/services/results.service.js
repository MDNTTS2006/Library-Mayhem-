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

module.exports = {
  rankPlayers,
  getFinishedGames
};
