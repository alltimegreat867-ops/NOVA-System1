const questPool = [
  { id: 'shadowcombo', text: 'Do 5 rounds of shadowboxing', xp: 25, stat: 'STR', statGain: 2, rarity: 'common' },
  { id: 'footworkdrill', text: 'Complete footwork ladder drills', xp: 22, stat: 'AGI', statGain: 2, rarity: 'common' },
  { id: 'reactionflow', text: 'Practice reflex dodging drills', xp: 20, stat: 'AGI', statGain: 2, rarity: 'uncommon' },
  { id: 'combatconditioning', text: 'Finish a combat conditioning circuit', xp: 24, stat: 'END', statGain: 2, rarity: 'uncommon' },
  { id: 'pushups', text: 'Do 3 sets of pushups and core work', xp: 20, stat: 'STR', statGain: 2, rarity: 'common' },
  { id: 'squats', text: 'Complete 4 sets of squats and lunges', xp: 18, stat: 'STR', statGain: 2, rarity: 'common' },
  { id: 'run5k', text: 'Run or jog 5 kilometers', xp: 28, stat: 'END', statGain: 3, rarity: 'uncommon' },
  { id: 'longwalk', text: 'Walk briskly for 45 minutes', xp: 18, stat: 'END', statGain: 2, rarity: 'common' },
  { id: 'stretch15', text: 'Do a 15-minute mobility stretch routine', xp: 14, stat: 'END', statGain: 1, rarity: 'common' },
  { id: 'readpages', text: 'Read a book for 30 minutes', xp: 16, stat: 'INT', statGain: 2, rarity: 'common' },
  { id: 'studyfocus', text: 'Do a focused study session', xp: 18, stat: 'INT', statGain: 2, rarity: 'common' },
  { id: 'chessmatch', text: 'Play a strategic chess session', xp: 15, stat: 'INT', statGain: 1, rarity: 'uncommon' },
  { id: 'cleanroom', text: 'Organize your space and clear clutter', xp: 14, stat: 'DIS', statGain: 2, rarity: 'common' },
  { id: 'earlyrise', text: 'Wake up early and start strong', xp: 12, stat: 'DIS', statGain: 1, rarity: 'common' },
  { id: 'focusblock', text: 'Complete a distraction-free work block', xp: 16, stat: 'DIS', statGain: 2, rarity: 'common' },
  { id: 'breathing', text: 'Do breathing and cooldown recovery work', xp: 12, stat: 'END', statGain: 1, rarity: 'common' },
  { id: 'mobility', text: 'Follow a flexibility and recovery flow', xp: 14, stat: 'END', statGain: 1, rarity: 'common' },
  { id: 'waterhabit', text: 'Maintain hydration and recovery habits', xp: 10, stat: 'DIS', statGain: 1, rarity: 'common' },
  { id: 'kickcircuits', text: 'Do 5 sets of kick circuits and leg drills', xp: 26, stat: 'AGI', statGain: 3, rarity: 'rare' },
  { id: 'deepmeditation', text: 'Complete a 45-minute deep meditation', xp: 24, stat: 'INT', statGain: 3, rarity: 'rare' }
];
let performance = JSON.parse(localStorage.getItem("performance")) || {
  completed: 0,
  total: 0
};
const hiddenQuestPool = [
  { id: 'hidden_50_pushups', text: 'SYSTEM TRIAL: Complete 50 pushups without stopping', xp: 60, stat: 'STR', statGain: 5, rarity: 'epic', unlockCondition: sys => sys.dailyCompletedToday() >= 4, hiddenRarity: 'rare' },
  { id: 'hidden_silent_discipline', text: 'SILENT DISCIPLINE TEST: No distractions for 2 hours', xp: 70, stat: 'DIS', statGain: 6, rarity: 'epic', unlockCondition: sys => sys.streak.current >= 7, hiddenRarity: 'epic' },
  { id: 'hidden_speedrun', text: 'AGILITY CHALLENGE: Run 2K at fastest pace possible', xp: 55, stat: 'AGI', statGain: 4, rarity: 'epic', unlockCondition: sys => sys.stats.AGI >= 35, hiddenRarity: 'rare' },
  { id: 'hidden_chainbreaker', text: 'HIDDEN PATH: Complete a quest chain under special conditions', xp: 120, stat: 'INT', statGain: 5, rarity: 'legendary', unlockCondition: sys => sys.isChainComplete('combat_path') || sys.isChainComplete('fitness_path') || sys.isChainComplete('mind_path'), hiddenRarity: 'legendary', rewardTitleId: 'phantom_ascendant', rewardSkillId: 'fate_breaker' },
  { id: 'hidden_title_awakening', text: 'UNKNOWN MISSION DETECTED: A new title calls to you', xp: 140, stat: 'INT', statGain: 4, rarity: 'legendary', unlockCondition: sys => sys.unlockedTitles.filter(id => sys.getTitleById(id)?.rarity === 'rare').length >= 5, hiddenRarity: 'legendary', rewardTitleId: 'void_monarch' },
  { id: 'hidden_major_collision', text: 'HIDDEN OBJECTIVE DISCOVERED: Complete 10 major quests', xp: 200, stat: 'STR', statGain: 6, rarity: 'mythic', unlockCondition: sys => sys.countMajorCompleted() >= 10, hiddenRarity: 'mythic', rewardTitleId: 'world_breaker', rewardSkillId: 'system_override' },
  { id: 'hidden_streak_lord', text: 'SPECIAL CONDITIONS MET: Maintain a 21-day streak', xp: 170, stat: 'DIS', statGain: 6, rarity: 'mythic', unlockCondition: sys => sys.streak.current >= 21, hiddenRarity: 'mythic', rewardTitleId: 'the_unshaken' },
  { id: 'hidden_stat_ascension', text: 'HIDDEN OBJECTIVE DISCOVERED: Reach a key stat threshold', xp: 160, stat: 'END', statGain: 5, rarity: 'legendary', unlockCondition: sys => sys.stats.Endurance >= 50 || sys.stats.INT >= 50 || sys.stats.AGI >= 50, hiddenRarity: 'legendary' }
];

const bossQuestPool = [
  { id: 'endurancetrial', text: 'SYSTEM ALERT: Endurance Trial Activated — Run 5K under time limit', xp: 100, stat: 'END', statGain: 8, rarity: 'epic' },
  { id: 'strengthtest', text: 'STRENGTH TEST: Complete 100 pushups total in sets', xp: 90, stat: 'STR', statGain: 7, rarity: 'epic' },
  { id: 'mastermind', text: 'MASTERMIND CHALLENGE: Solve complex chess problems for 1 hour', xp: 85, stat: 'INT', statGain: 7, rarity: 'epic' }
];
const makeTitle = (id, name, rarity, unlockHint, condition) => ({ id, name, rarity, unlockHint, condition });

const commonTitles = [
  makeTitle('adaptive_unit', 'Adaptive Unit', 'common', 'Start here by evolving your stats.', sys => true),
  makeTitle('rising_wanderer', 'Rising Wanderer', 'common', 'Complete 6 daily quests.', sys => sys.adaptive.totalQuestsCompleted >= 6),
  makeTitle('daily_challenger', 'Daily Challenger', 'common', 'Finish 8 daily quests.', sys => sys.adaptive.totalQuestsCompleted >= 8),
  makeTitle('iron_beginner', 'Iron Beginner', 'common', 'Reach level 2.', sys => sys.level >= 2),
  makeTitle('rookie_hunter', 'Rookie Hunter', 'common', 'Complete 5 combat quests.', sys => sys.adaptive.totalQuestsCompleted >= 5),
  makeTitle('path_seeker', 'Path Seeker', 'common', 'Unlock your first quest chain stage.', sys => sys.chainProgress.combat_path >= 1 || sys.chainProgress.fitness_path >= 1 || sys.chainProgress.mind_path >= 1),
  makeTitle('first_step', 'First Step', 'common', 'Complete your first quest.', sys => sys.adaptive.totalQuestsCompleted >= 1),
  makeTitle('focus_recruit', 'Focus Recruit', 'common', 'Reach INT 15.', sys => sys.stats.INT >= 15),
  makeTitle('training_disciple', 'Training Disciple', 'common', 'Reach STR 12 or AGI 12.', sys => sys.stats.STR >= 12 || sys.stats.AGI >= 12),
  makeTitle('steady_starter', 'Steady Starter', 'common', 'Maintain a 2-day streak.', sys => sys.streak.current >= 2),
  makeTitle('endurance_seed', 'Endurance Seed', 'common', 'Reach Endurance 12.', sys => sys.stats.Endurance >= 12),
  makeTitle('mind_apprentice', 'Mind Apprentice', 'common', 'Complete 10 quests total.', sys => sys.adaptive.totalQuestsCompleted >= 10),
  makeTitle('discipline_learner', 'Discipline Learner', 'common', 'Reach Discipline 12.', sys => sys.stats.Discipline >= 12),
  makeTitle('spark_ascendant', 'Spark Ascendant', 'common', 'Reach level 3.', sys => sys.level >= 3),
  makeTitle('habit_warden', 'Habit Warden', 'common', 'Complete 3 weekly quests.', sys => sys.weeklyQuests.filter(q => q.completed || false).length >= 3 || sys.adaptive.totalQuestsCompleted >= 12),
  makeTitle('novice_blade', 'Novice Blade', 'common', 'Earn 20 points.', sys => sys.points >= 20),
  makeTitle('motion_starter', 'Motion Starter', 'common', 'Reach AGI 10.', sys => sys.stats.AGI >= 10),
  makeTitle('calm_beginner', 'Calm Beginner', 'common', 'Complete 4 recovery or discipline quests.', sys => sys.adaptive.totalQuestsCompleted >= 4 && sys.stats.Discipline >= 10),
  makeTitle('resolve_knight', 'Resolve Knight', 'common', 'Maintain a 3-day streak.', sys => sys.streak.current >= 3),
  makeTitle('first_light', 'First Light', 'common', 'Unlock your first skill.', sys => sys.unlockedSkills.length >= 1),
  makeTitle('grit_recruit', 'Grit Recruit', 'common', 'Complete 15 quests total.', sys => sys.adaptive.totalQuestsCompleted >= 15),
  makeTitle('pulse_runner', 'Pulse Runner', 'common', 'Complete 3 movement-based quests.', sys => sys.adaptive.totalQuestsCompleted >= 3),
  makeTitle('insight_trainee', 'Insight Trainee', 'common', 'Reach INT 18.', sys => sys.stats.INT >= 18),
  makeTitle('core_awakener', 'Core Awakener', 'common', 'Reach Endurance 15.', sys => sys.stats.Endurance >= 15),
  makeTitle('beginner_sentinel', 'Beginner Sentinel', 'common', 'Earn 30 points.', sys => sys.points >= 30)
];

const rareTitles = [
  makeTitle('shadow_runner', 'Shadow Runner', 'rare', 'Complete 20 daily quests.', sys => sys.adaptive.totalQuestsCompleted >= 20),
  makeTitle('silent_fang', 'Silent Fang', 'rare', 'Reach INT 30.', sys => sys.stats.INT >= 30),
  makeTitle('storm_chaser', 'Storm Chaser', 'rare', 'Finish 5 weekly quests.', sys => sys.isWeeklyCompleted('weekly_run15k') || sys.isWeeklyCompleted('weekly_strengthcircle') || sys.isWeeklyCompleted('weekly_battleprep') || sys.isWeeklyCompleted('weekly_bookclub') || sys.isWeeklyCompleted('weekly_focusdeepwork') || sys.isWeeklyCompleted('weekly_chessmarathon') || sys.isWeeklyCompleted('weekly_warriorflow') || sys.isWeeklyCompleted('weekly_productivityblock') || sys.isWeeklyCompleted('weekly_combatcraft') || sys.isWeeklyCompleted('weekly_endurancechallenge') || sys.isWeeklyCompleted('weekly_disciplineplan')), 
  makeTitle('moonlit_hunter', 'Moonlit Hunter', 'rare', 'Reach level 8 and 40 points.', sys => sys.level >= 8 && sys.points >= 40),
  makeTitle('lone_vanguard', 'Lone Vanguard', 'rare', 'Finish 8 boss or major quests.', sys => sys.adaptive.bossMajorCompleted >= 8),
  makeTitle('iron_spirit', 'Iron Spirit', 'rare', 'Reach Discipline 25.', sys => sys.stats.Discipline >= 25),
  makeTitle('crimson_walker', 'Crimson Walker', 'rare', 'Reach STR 20 or AGI 20.', sys => sys.stats.STR >= 20 || sys.stats.AGI >= 20),
  makeTitle('phantom_blade', 'Phantom Blade', 'rare', 'Unlock 2 skills.', sys => sys.unlockedSkills.length >= 2),
  makeTitle('silver_vow', 'Silver Vow', 'rare', 'Maintain a 5-day streak.', sys => sys.streak.current >= 5),
  makeTitle('ember_warden', 'Ember Warden', 'rare', 'Reach Endurance 25.', sys => sys.stats.Endurance >= 25),
  makeTitle('night_bloom', 'Night Bloom', 'rare', 'Complete 30 quests total.', sys => sys.adaptive.totalQuestsCompleted >= 30),
  makeTitle('blaze_scout', 'Blaze Scout', 'rare', 'Complete 2 major quests.', sys => sys.countMajorCompleted() >= 2),
  makeTitle('frost_recon', 'Frost Recon', 'rare', 'Reach level 9.', sys => sys.level >= 9),
  makeTitle('echo_ranger', 'Echo Ranger', 'rare', 'Complete 3 achievement milestones.', sys => sys.unlockedAchievements.length >= 3),
  makeTitle('wild_crest', 'Wild Crest', 'rare', 'Reach AGI 30.', sys => sys.stats.AGI >= 30),
  makeTitle('monsoon_veil', 'Monsoon Veil', 'rare', 'Complete a fitness or combat chain stage.', sys => sys.chainProgress.combat_path >= 2 || sys.chainProgress.fitness_path >= 2),
  makeTitle('soul_recon', 'Soul Recon', 'rare', 'Complete 40 quests total.', sys => sys.adaptive.totalQuestsCompleted >= 40),
  makeTitle('drift_knight', 'Drift Knight', 'rare', 'Earn 80 points.', sys => sys.points >= 80),
  makeTitle('tactical_wisp', 'Tactical Wisp', 'rare', 'Reach INT 35.', sys => sys.stats.INT >= 35),
  makeTitle('vigilant_crest', 'Vigilant Crest', 'rare', 'Unlock the Focused Mind skill.', sys => sys.isSkillUnlocked('focused_mind')), 
  makeTitle('thunder_mark', 'Thunder Mark', 'rare', 'Reach Endurance 30.', sys => sys.stats.Endurance >= 30),
  makeTitle('rune_sentinel', 'Rune Sentinel', 'rare', 'Reach Discipline 35.', sys => sys.stats.Discipline >= 35),
  makeTitle('vanguard_spark', 'Vanguard Spark', 'rare', 'Complete 10 combat quests.', sys => sys.adaptive.totalQuestsCompleted >= 10 && (sys.stats.STR >= 15 || sys.stats.AGI >= 15)),
  makeTitle('arc_rebel', 'Arc Rebel', 'rare', 'Reach level 10 and earn 150 points.', sys => sys.level >= 10 && sys.points >= 150),
  makeTitle('zero_hour', 'Zero Hour', 'rare', 'Complete 5 weekly quests.', sys => Array.from({ length: 7 }, (_, i) => i).some(() => false) || sys.adaptive.totalQuestsCompleted >= 50)
];

const epicTitles = [
  makeTitle('void_striker', 'Void Striker', 'epic', 'Complete 15 boss/major quests.', sys => sys.adaptive.bossMajorCompleted >= 15),
  makeTitle('soul_igniter', 'Soul Igniter', 'epic', 'Reach level 20.', sys => sys.level >= 20),
  makeTitle('eclipse_reaper', 'Eclipse Reaper', 'epic', 'Complete the Mind Path.', sys => sys.isChainComplete('mind_path')),
  makeTitle('arcane_vanguard', 'Arcane Vanguard', 'epic', 'Unlock 5 rare titles.', sys => sys.unlockedTitles.filter(id => sys.getTitleById(id)?.rarity === 'rare').length >= 5),
  makeTitle('thunder_sovereign', 'Thunder Sovereign', 'epic', 'Reach Endurance 45.', sys => sys.stats.Endurance >= 45),
  makeTitle('phantom_ascendant', 'Phantom Ascendant', 'epic', 'Unlock the elite boss hunter skill or title.', sys => sys.isSkillUnlocked('elite_hunter') || sys.isTitleUnlocked('boss_hunter')),
  makeTitle('infernal_tactician', 'Infernal Tactician', 'epic', 'Reach INT 45 and Discipline 40.', sys => sys.stats.INT >= 45 && sys.stats.Discipline >= 40),
  makeTitle('starborn_warrior', 'Starborn Warrior', 'epic', 'Complete 2 chain paths.', sys => [sys.chainProgress.combat_path, sys.chainProgress.fitness_path, sys.chainProgress.mind_path].filter(v => v >= 1).length >= 2),
  makeTitle('ember_reign', 'Ember Reign', 'epic', 'Maintain a 10-day streak.', sys => sys.streak.current >= 10),
  makeTitle('rune_collector', 'Rune Collector', 'epic', 'Unlock 3 skills.', sys => sys.unlockedSkills.length >= 3),
  makeTitle('aegis_breaker', 'Aegis Breaker', 'epic', 'Complete 60 quests total.', sys => sys.adaptive.totalQuestsCompleted >= 60),
  makeTitle('midnight_warden', 'Midnight Warden', 'epic', 'Complete 8 major quests.', sys => sys.countMajorCompleted() >= 8),
  makeTitle('dread_crescent', 'Dread Crescent', 'epic', 'Reach AGI 40 and STR 35.', sys => sys.stats.AGI >= 40 && sys.stats.STR >= 35),
  makeTitle('crystal_vortex', 'Crystal Vortex', 'epic', 'Complete 3 weekly quests in one week.', sys => sys.adaptive.totalQuestsCompleted >= 75),
  makeTitle('storm_heart', 'Storm Heart', 'epic', 'Earn 150 points.', sys => sys.points >= 150),
  makeTitle('spectrum_slayer', 'Spectrum Slayer', 'epic', 'Complete the Combat Path.', sys => sys.isChainComplete('combat_path')),
  makeTitle('nova_guardian', 'Nova Guardian', 'epic', 'Unlock 8 rare titles.', sys => sys.unlockedTitles.filter(id => sys.getTitleById(id)?.rarity === 'rare').length >= 8),
  makeTitle('scorch_legend', 'Scorch Legend', 'epic', 'Reach level 25 and Endurance 40.', sys => sys.level >= 25 && sys.stats.Endurance >= 40),
  makeTitle('grave_scout', 'Grave Scout', 'epic', 'Complete 20 boss/major quests.', sys => sys.adaptive.bossMajorCompleted >= 20),
  makeTitle('vicious_epoch', 'Vicious Epoch', 'epic', 'Maintain a 12-day streak.', sys => sys.streak.current >= 12),
  makeTitle('lunar_arbiter', 'Lunar Arbiter', 'epic', 'Unlock the Ascension skill.', sys => sys.isSkillUnlocked('ascension')),
  makeTitle('halo_brawler', 'Halo Brawler', 'epic', 'Reach STR 40.', sys => sys.stats.STR >= 40),
  makeTitle('fatebound_reign', 'Fatebound Reign', 'epic', 'Complete 3 different paths.', sys => [sys.isChainComplete('combat_path'), sys.isChainComplete('fitness_path'), sys.isChainComplete('mind_path')].filter(Boolean).length >= 3),
  makeTitle('sable_commander', 'Sable Commander', 'epic', 'Unlock 6 achievements.', sys => sys.unlockedAchievements.length >= 6),
  makeTitle('boss_hunter', 'Boss Hunter', 'epic', 'Complete 10 boss/major quests.', sys => sys.adaptive.bossMajorCompleted >= 10)
];

const legendaryTitles = [
  makeTitle('emperor_of_discipline', 'Emperor of Discipline', 'legendary', 'Reach Discipline 55.', sys => sys.stats.Discipline >= 55),
  makeTitle('celestial_warrior', 'Celestial Warrior', 'legendary', 'Complete all main paths.', sys => sys.isChainComplete('combat_path') && sys.isChainComplete('fitness_path') && sys.isChainComplete('mind_path')),
  makeTitle('abyss_walker', 'Abyss Walker', 'legendary', 'Complete 20 boss/major quests.', sys => sys.adaptive.bossMajorCompleted >= 20),
  makeTitle('titan_breaker', 'Titan Breaker', 'legendary', 'Reach level 40.', sys => sys.level >= 40),
  makeTitle('sovereign_of_focus', 'Sovereign of Focus', 'legendary', 'Reach INT 55.', sys => sys.stats.INT >= 55),
  makeTitle('the_unshaken', 'The Unshaken', 'legendary', 'Maintain a 21-day streak.', sys => sys.streak.current >= 21),
  makeTitle('dragonheart', 'Dragonheart', 'legendary', 'Complete 300 quests total.', sys => sys.adaptive.totalQuestsCompleted >= 300),
  makeTitle('king_of_persistence', 'King of Persistence', 'legendary', 'Unlock 8 rare titles.', sys => sys.unlockedTitles.filter(id => sys.getTitleById(id)?.rarity === 'rare').length >= 8),
  makeTitle('heaven_splitter', 'Heaven Splitter', 'legendary', 'Reach level 35 and 250 points.', sys => sys.level >= 35 && sys.points >= 250),
  makeTitle('grave_emperor', 'Grave Emperor', 'legendary', 'Unlock 10 achievements.', sys => sys.unlockedAchievements.length >= 10),
  makeTitle('sunset_dominion', 'Sunset Dominion', 'legendary', 'Complete 15 major quests.', sys => sys.countMajorCompleted() >= 15),
  makeTitle('starfall_king', 'Starfall King', 'legendary', 'Reach INT 60 and Endurance 50.', sys => sys.stats.INT >= 60 && sys.stats.Endurance >= 50),
  makeTitle('ember_throne', 'Ember Throne', 'legendary', 'Complete 2 hidden quests.', sys => sys.hiddenQuests.filter(q => q.completed).length >= 2),
  makeTitle('void_regent', 'Void Regent', 'legendary', 'Unlock 3 epic titles.', sys => sys.unlockedTitles.filter(id => sys.getTitleById(id)?.rarity === 'epic').length >= 3),
  makeTitle('iron_destiny', 'Iron Destiny', 'legendary', 'Reach Discipline 50 and STR 45.', sys => sys.stats.Discipline >= 50 && sys.stats.STR >= 45),
  makeTitle('orion_spear', 'Orion Spear', 'legendary', 'Reach AGI 50.', sys => sys.stats.AGI >= 50),
  makeTitle('eclipse_monarch', 'Eclipse Monarch', 'legendary', 'Complete the Hidden Path.', sys => sys.isChainComplete('hidden_path')),
  makeTitle('rune_overlord', 'Rune Overlord', 'legendary', 'Unlock 4 skills.', sys => sys.unlockedSkills.length >= 4),
  makeTitle('chaos_ascendant', 'Chaos Ascendant', 'legendary', 'Complete 100 quests with 20+ in at least 3 stats.', sys => sys.adaptive.totalQuestsCompleted >= 100 && [sys.stats.STR, sys.stats.AGI, sys.stats.INT, sys.stats.Discipline, sys.stats.Endurance].filter(v => v >= 20).length >= 3),
  makeTitle('storm_executor', 'Storm Executor', 'legendary', 'Earn 300 points.', sys => sys.points >= 300),
  makeTitle('aegis_legend', 'Aegis Legend', 'legendary', 'Unlock the System Override skill.', sys => sys.isSkillUnlocked('system_override')),
  makeTitle('mythic_overlord', 'Mythic Overlord', 'legendary', 'Unlock 10 rare titles and reach level 30.', sys => sys.unlockedTitles.filter(id => sys.getTitleById(id)?.rarity === 'rare').length >= 10 && sys.level >= 30),
  makeTitle('unshaken_reign', 'Unshaken Reign', 'legendary', 'Maintain a 25-day streak.', sys => sys.streak.current >= 25),
  makeTitle('astral_warden', 'Astral Warden', 'legendary', 'Complete 250 quests total.', sys => sys.adaptive.totalQuestsCompleted >= 250),
  makeTitle('nightfall_crown', 'Nightfall Crown', 'legendary', 'Complete 25 boss/major quests.', sys => sys.adaptive.bossMajorCompleted >= 25),
  makeTitle('sable_king', 'Sable King', 'legendary', 'Unlock 5 epic titles.', sys => sys.unlockedTitles.filter(id => sys.getTitleById(id)?.rarity === 'epic').length >= 5)
];

const mythicTitles = [
  makeTitle('monarch_of_ascension', 'Monarch of Ascension', 'mythic', 'Reach level 50 and complete 400 quests.', sys => sys.level >= 50 && sys.adaptive.totalQuestsCompleted >= 400),
  makeTitle('void_monarch', 'Void Monarch', 'mythic', 'Complete the hidden path.', sys => sys.isChainComplete('hidden_path')),
  makeTitle('divine_challenger', 'Divine Challenger', 'mythic', 'Reach INT 65 and Discipline 60.', sys => sys.stats.INT >= 65 && sys.stats.Discipline >= 60),
  makeTitle('world_breaker', 'World Breaker', 'mythic', 'Complete 30 boss/major quests.', sys => sys.adaptive.bossMajorCompleted >= 30),
  makeTitle('eternal_conqueror', 'Eternal Conqueror', 'mythic', 'Unlock 3 legendary titles.', sys => sys.unlockedTitles.filter(id => sys.getTitleById(id)?.rarity === 'legendary').length >= 3),
  makeTitle('apex_sovereign', 'Apex Sovereign', 'mythic', 'Reach level 55 or higher.', sys => sys.level >= 55),
  makeTitle('fate_rewriter', 'Fate Rewriter', 'mythic', 'Unlock 10 rare titles.', sys => sys.unlockedTitles.filter(id => sys.getTitleById(id)?.rarity === 'rare').length >= 10),
  makeTitle('the_unbound_one', 'The Unbound One', 'mythic', 'Reach AGI 65 and Endurance 60.', sys => sys.stats.AGI >= 65 && sys.stats.Endurance >= 60),
  makeTitle('shadow_of_infinity', 'Shadow of Infinity', 'mythic', 'Complete 500 quests total.', sys => sys.adaptive.totalQuestsCompleted >= 500),
  makeTitle('absolute_transcendent', 'Absolute Transcendent', 'mythic', 'Own 5 mythic titles or complete all paths.', sys => sys.unlockedTitles.filter(id => sys.getTitleById(id)?.rarity === 'mythic').length >= 5 || (sys.isChainComplete('combat_path') && sys.isChainComplete('fitness_path') && sys.isChainComplete('mind_path') && sys.isChainComplete('hidden_path'))),
  makeTitle('cosmic_sovereign', 'Cosmic Sovereign', 'mythic', 'Reach level 60.', sys => sys.level >= 60),
  makeTitle('origin_overlord', 'Origin Overlord', 'mythic', 'Unlock 5 legendary titles.', sys => sys.unlockedTitles.filter(id => sys.getTitleById(id)?.rarity === 'legendary').length >= 5),
  makeTitle('primordial_reign', 'Primordial Reign', 'mythic', 'Complete 400 quests and all main paths.', sys => sys.adaptive.totalQuestsCompleted >= 400 && sys.isChainComplete('combat_path') && sys.isChainComplete('fitness_path') && sys.isChainComplete('mind_path')),
  makeTitle('astral_nihil', 'Astral Nihil', 'mythic', 'Maintain a 30-day streak.', sys => sys.streak.current >= 30),
  makeTitle('soul_redeemer', 'Soul Redeemer', 'mythic', 'Complete 3 hidden quests.', sys => sys.hiddenQuests.filter(q => q.completed).length >= 3),
  makeTitle('quantum_warlord', 'Quantum Warlord', 'mythic', 'Unlock the System Override skill and 5 epic titles.', sys => sys.isSkillUnlocked('system_override') && sys.unlockedTitles.filter(id => sys.getTitleById(id)?.rarity === 'epic').length >= 5),
  makeTitle('nova_apex', 'Nova Apex', 'mythic', 'Reach 70 in any two stats.', sys => [sys.stats.STR, sys.stats.AGI, sys.stats.INT, sys.stats.Discipline, sys.stats.Endurance].filter(v => v >= 70).length >= 2),
  makeTitle('zenith_king', 'Zenith King', 'mythic', 'Complete 600 quests total.', sys => sys.adaptive.totalQuestsCompleted >= 600),
  makeTitle('cataclysm_realm', 'Cataclysm Realm', 'mythic', 'Unlock 8 epic titles.', sys => sys.unlockedTitles.filter(id => sys.getTitleById(id)?.rarity === 'epic').length >= 8),
  makeTitle('eclipse_immortal', 'Eclipse Immortal', 'mythic', 'Complete 40 boss/major quests.', sys => sys.adaptive.bossMajorCompleted >= 40),
  makeTitle('finality_archon', 'Finality Archon', 'mythic', 'Complete all quest chains including hidden path.', sys => sys.isChainComplete('combat_path') && sys.isChainComplete('fitness_path') && sys.isChainComplete('mind_path') && sys.isChainComplete('hidden_path')),
  makeTitle('starforge_legend', 'Starforge Legend', 'mythic', 'Reach 1000 total experience and 500 points.', sys => sys.exp >= 1000 && sys.points >= 500),
  makeTitle('dimension_breaker', 'Dimension Breaker', 'mythic', 'Unlock 12 rare titles.', sys => sys.unlockedTitles.filter(id => sys.getTitleById(id)?.rarity === 'rare').length >= 12),
  makeTitle('unbroken_aeon', 'Unbroken Aeon', 'mythic', 'Maintain a 45-day streak.', sys => sys.streak.current >= 45),
  makeTitle('reality_weaver', 'Reality Weaver', 'mythic', 'Complete 20 major quests and 3 hidden quests.', sys => sys.countMajorCompleted() >= 20 && sys.hiddenQuests.filter(q => q.completed).length >= 3),
  makeTitle('sundered_throne', 'Sundered Throne', 'mythic', 'Own 5 mythic titles.', sys => sys.unlockedTitles.filter(id => sys.getTitleById(id)?.rarity === 'mythic').length >= 5)
];

const titlePool = [
  ...commonTitles,
  ...rareTitles,
  ...epicTitles,
  ...legendaryTitles,
  ...mythicTitles
];
const achievementPool = [
  { id: 'first_blood', name: 'First Blood', category: 'Quest achievements', description: 'Complete your first quest.', hint: 'Finish any available quest to spark the first milestone.', icon: '⚔', rewardXP: 40, rewardPoints: 8, condition: sys => sys.adaptive.totalQuestsCompleted >= 1 },
  { id: 'relentless', name: 'Relentless', category: 'Streak achievements', description: 'Maintain a 7-day streak.', hint: 'Keep your streak alive for a full week.', icon: '⏳', rewardXP: 60, rewardPoints: 12, condition: sys => sys.streak.current >= 7 },
  { id: 'iron_body', name: 'Iron Body', category: 'Fitness achievements', description: 'Reach Endurance 25.', hint: 'Push endurance through sustained training and distance.', icon: '💪', rewardXP: 80, rewardPoints: 15, condition: sys => sys.stats.Endurance >= 25 },
  { id: 'tactical_mind', name: 'Tactical Mind', category: 'Intelligence achievements', description: 'Reach INT 25.', hint: 'Train your mind with study, reading, and strategy.', icon: '🧠', rewardXP: 80, rewardPoints: 15, condition: sys => sys.stats.INT >= 25 },
  { id: 'unstoppable', name: 'Unstoppable', category: 'Progression achievements', description: 'Complete 100 quests.', hint: 'Stay consistent and let growth compound over time.', icon: '⬢', rewardXP: 120, rewardPoints: 20, condition: sys => sys.adaptive.totalQuestsCompleted >= 100 },
  { id: 'shadow_hunter', name: 'Shadow Hunter', category: 'Combat achievements', description: 'Complete multiple combat-focused challenges.', hint: 'Push through combat and agility milestones.', icon: '🌑', rewardXP: 100, rewardPoints: 18, condition: sys => sys.adaptive.totalQuestsCompleted >= 20 && (sys.stats.STR >= 20 || sys.stats.AGI >= 20) },
  { id: 'marathon_mind', name: 'Marathon Mind', category: 'Intelligence achievements', description: 'Read and study at a sustained pace.', hint: 'Let your knowledge grow through repeated intellectual work.', icon: '📚', rewardXP: 100, rewardPoints: 18, condition: sys => sys.adaptive.totalQuestsCompleted >= 25 && sys.stats.INT >= 20 },
  { id: 'beyond_limits', name: 'Beyond Limits', category: 'Progression achievements', description: 'Reach major progression milestones.', hint: 'Advance your level and unlock new thresholds.', icon: '☄', rewardXP: 140, rewardPoints: 24, condition: sys => sys.level >= 20 || sys.adaptive.bossMajorCompleted >= 10 },
  { id: 'veilbreaker', name: 'Veilbreaker', category: 'Hidden achievements', description: 'Discover a hidden pathway and break the veil.', hint: 'A secret route opens when the system is fully tested.', icon: '✦', rewardXP: 180, rewardPoints: 30, hidden: true, rewardTitleId: 'void_monarch', titleChance: 0.2, condition: sys => sys.isChainComplete('hidden_path') }
];
const skillPool = [
  { id: 'quick_learner', name: 'Quick Learner', rarity: 'common', description: '+5% XP gain', requirement: 'Reach level 5', condition: sys => sys.level >= 5 },
  { id: 'focused_mind', name: 'Focused Mind', rarity: 'common', description: '+5% INT gains', requirement: 'INT 25', condition: sys => sys.stats.INT >= 25 },
  { id: 'steady_progress', name: 'Steady Progress', rarity: 'common', description: '+5% quest points gained', requirement: 'Earn 100 total points', condition: sys => sys.points >= 100 },
  { id: 'lucky_roll', name: 'Lucky Roll', rarity: 'rare', description: 'Increased chance for rare quests', requirement: 'Complete 50 quests', condition: sys => sys.adaptive.totalQuestsCompleted >= 50 },
  { id: 'iron_will_skill', name: 'Iron Will', rarity: 'rare', description: '+5% Discipline gain', requirement: 'Discipline 30', condition: sys => sys.stats.Discipline >= 30 },
  { id: 'swift_step', name: 'Swift Step', rarity: 'rare', description: '+5% AGI gain from movement quests', requirement: 'AGI 30', condition: sys => sys.stats.AGI >= 30 },
  { id: 'relentless', name: 'Relentless', rarity: 'epic', description: 'Protect streak once per week', requirement: '14-day streak', condition: sys => sys.streak.current >= 14 },
  { id: 'combat_instinct', name: 'Combat Instinct', rarity: 'epic', description: 'Increased combat quest rewards', requirement: 'STR 40 or 10 boss wins', condition: sys => sys.stats.STR >= 40 || sys.adaptive.bossMajorCompleted >= 10 },
  { id: 'momentum', name: 'Momentum', rarity: 'epic', description: 'Completing quests boosts next quest rewards', requirement: 'Complete 75 quests', condition: sys => sys.adaptive.totalQuestsCompleted >= 75 },
  { id: 'elite_hunter', name: 'Elite Hunter', rarity: 'legendary', description: 'Increased boss rewards', requirement: 'Complete 15 boss/major quests', condition: sys => sys.adaptive.bossMajorCompleted >= 15 },
  { id: 'ascension', name: 'Ascension', rarity: 'legendary', description: 'Larger rewards for difficult quests', requirement: 'Reach level 30', condition: sys => sys.level >= 30 },
  { id: 'system_override', name: 'System Override', rarity: 'mythic', description: 'Chance to upgrade quest rarity', requirement: 'Reach level 45 and 200 quests', condition: sys => sys.level >= 45 && sys.adaptive.totalQuestsCompleted >= 200 },
  { id: 'fate_breaker', name: 'Fate Breaker', rarity: 'mythic', description: 'Hidden quests appear more often', requirement: 'Unlock Mythic Overlord title', condition: sys => sys.isTitleUnlocked('mythic_overlord') }
];
const skillEvolutionPool = [
  { id: 'elite_learner', baseId: 'quick_learner', name: 'Elite Learner', description: '+7% XP gain', hint: 'A sharper mind emerges after repeated study and sustained growth.', condition: sys => sys.isSkillUnlocked('quick_learner') && sys.adaptive.totalQuestsCompleted >= 50 && sys.streak.current >= 7, bonus: { xpMult: 0.02 } },
  { id: 'master_scholar', baseId: 'quick_learner', name: 'Master Scholar', description: '+9% XP gain', hint: 'True mastery awakens after deep knowledge and higher-level progression.', condition: sys => sys.isSkillUnlocked('elite_learner') && sys.stats.INT >= 35 && sys.isChainComplete('mind_path'), bonus: { xpMult: 0.02 } },
  { id: 'fate_breaker', baseId: 'lucky_roll', name: 'Fate Breaker', description: '+3% hidden quest boost', hint: 'Luck begins to bend when hidden paths are tested.', condition: sys => sys.isSkillUnlocked('lucky_roll') && sys.hiddenQuests.some(q => q.completed), bonus: { hiddenQuestBoost: 0.03 } },
  { id: 'destiny_override', baseId: 'lucky_roll', name: 'Destiny Override', description: '+5% hidden quest boost', hint: 'A deeper resonance appears after major progression and repeated fortune.', condition: sys => sys.isSkillEvolutionUnlocked('fate_breaker') && sys.adaptive.bossMajorCompleted >= 8 && sys.level >= 20, bonus: { hiddenQuestBoost: 0.02 } },
  { id: 'unshaken_mind', baseId: 'iron_will_skill', name: 'Unshaken Mind', description: '+7% Discipline gain', hint: 'Discipline hardens further under sustained streaks.', condition: sys => sys.isSkillUnlocked('iron_will_skill') && sys.streak.current >= 10, bonus: { disciplineMult: 0.02 } },
  { id: 'absolute_resolve', baseId: 'iron_will_skill', name: 'Absolute Resolve', description: '+9% Discipline gain', hint: 'A final layer of endurance forms after relentless consistency.', condition: sys => sys.isSkillEvolutionUnlocked('unshaken_mind') && sys.stats.Discipline >= 40 && sys.isChainComplete('mind_path'), bonus: { disciplineMult: 0.02 } },
  { id: 'phantom_runner', baseId: 'swift_step', name: 'Phantom Runner', description: '+7% AGI gain', hint: 'The body remembers motion after repeated agility trials.', condition: sys => sys.isSkillUnlocked('swift_step') && sys.stats.AGI >= 35 && sys.adaptive.totalQuestsCompleted >= 40, bonus: { agiMult: 0.02 } },
  { id: 'void_runner', baseId: 'swift_step', name: 'Void Runner', description: '+9% AGI gain', hint: 'A ghostlike cadence emerges after major combat and fitness milestones.', condition: sys => sys.isSkillEvolutionUnlocked('phantom_runner') && sys.isChainComplete('combat_path') && sys.adaptive.bossMajorCompleted >= 5, bonus: { agiMult: 0.02 } },
  { id: 'battle_awareness', baseId: 'combat_instinct', name: 'Battle Awareness', description: '+7% combat reward gain', hint: 'Combat instincts sharpen after repeated hostile trials.', condition: sys => sys.isSkillUnlocked('combat_instinct') && (sys.skillState.questTypeUsage?.STR >= 8 || sys.skillState.questTypeUsage?.AGI >= 8), bonus: { combatMult: 0.02 } },
  { id: 'apex_predator', baseId: 'combat_instinct', name: 'Apex Predator', description: '+9% combat reward gain', hint: 'The final edge appears after major combat progression.', condition: sys => sys.isSkillEvolutionUnlocked('battle_awareness') && sys.adaptive.bossMajorCompleted >= 10 && sys.isChainComplete('combat_path'), bonus: { combatMult: 0.02 } }
];
const weeklyQuestPool = [
  { id: 'weekly_run15k', text: 'Run 15 kilometers across the week', xp: 130, stat: 'END', statGain: 7, points: 14, rarity: 'rare' },
  { id: 'weekly_strengthcircle', text: 'Complete four strength circuits', xp: 120, stat: 'STR', statGain: 6, points: 13, rarity: 'rare' },
  { id: 'weekly_battleprep', text: 'Train combat drills and agility combos', xp: 140, stat: 'AGI', statGain: 6, points: 15, rarity: 'epic' },
  { id: 'weekly_bookclub', text: 'Read and summarize a long-form book', xp: 110, stat: 'INT', statGain: 5, points: 12, rarity: 'uncommon' },
  { id: 'weekly_focusdeepwork', text: 'Complete three focused productivity sessions', xp: 120, stat: 'DIS', statGain: 7, points: 14, rarity: 'rare' },
  { id: 'weekly_chessmarathon', text: 'Play and analyze five chess games', xp: 115, stat: 'INT', statGain: 5, points: 12, rarity: 'uncommon' },
  { id: 'weekly_warriorflow', text: 'Complete endurance and mobility circuits', xp: 130, stat: 'END', statGain: 7, points: 14, rarity: 'rare' },
  { id: 'weekly_productivityblock', text: 'Finish five task blocks with zero distractions', xp: 105, stat: 'DIS', statGain: 6, points: 12, rarity: 'uncommon' },
  { id: 'weekly_combatcraft', text: 'Execute a week-long combat skill routine', xp: 135, stat: 'STR', statGain: 7, points: 15, rarity: 'rare' },
  { id: 'weekly_endurancechallenge', text: 'Push endurance with a long-distance challenge', xp: 145, stat: 'END', statGain: 8, points: 16, rarity: 'epic' },
  { id: 'weekly_disciplineplan', text: 'Follow a strict daily discipline plan', xp: 120, stat: 'DIS', statGain: 7, points: 14, rarity: 'rare' }
];
let playerData = JSON.parse(localStorage.getItem("playerData")) || {
  xp: 0,
  level: 1,
  str: 0,
  agi: 0,
  int: 0,
  end: 0,
  dis: 0,
  points: 0
};

let dailyState = JSON.parse(localStorage.getItem("dailyState")) || {
  date: null,
  quests: []
};
class System {
  constructor(){
    this.level = 1;
    this.exp = 0;
    this.base = 100;
    this.points = 0;
    this.logEl = document.getElementById('log');
    this.notifEl = document.getElementById('notif');
    this.systemLogEl = document.getElementById('systemLog');
    this.streak = this.loadStreak();
    this.lastQuestDay = '';
    this.lastWeeklyWeek = '';
    this.dailyQuests = [];
    this.weeklyQuests = [];
    this.unlockedTitles = ['adaptive_unit'];
    this.equippedTitle = 'Adaptive Unit';
    this.unlockedSkills = [];
    this.unlockedAchievements = [];
    this.evolvedSkills = [];
    this.skillState = { relentlessUsedWeek: '', momentumStack: 0, questTypeUsage: { STR: 0, AGI: 0, INT: 0, Discipline: 0, Endurance: 0 } };
    this.chainProgress = { combat_path: 0, fitness_path: 0, mind_path: 0, hidden_path: 0 };
    this.hiddenQuests = [];
    this.stats = {
      STR: 5,
      AGI: 5,
      INT: 5,
      Discipline: 5,
      Endurance: 5
    };
    this.adaptive = this.defaultAdaptiveState();
    this.majorQuests = [];

    const saved = JSON.parse(localStorage.getItem('systemData'));
    const legacyPlayer = this.loadLegacyPlayerData();

    if (saved) {
      this.level = saved.level ?? this.level;
      this.exp = saved.exp ?? this.exp;
      this.points = saved.points ?? this.points;
      this.stats = this.normalizeStatsObject(saved.stats ?? this.stats);
      this.dailyQuests = this.normalizeQuestList(saved.dailyQuests ?? this.dailyQuests);
      this.weeklyQuests = this.normalizeQuestList(saved.weeklyQuests ?? this.weeklyQuests);
      this.lastQuestDay = saved.lastQuestDay ?? this.lastQuestDay;
      this.lastWeeklyWeek = saved.lastWeeklyWeek ?? this.lastWeeklyWeek;
      this.unlockedTitles = saved.unlockedTitles ?? this.unlockedTitles;
      this.equippedTitle = saved.equippedTitle ?? this.equippedTitle;
      this.unlockedSkills = saved.unlockedSkills ?? [];
      this.unlockedAchievements = Array.isArray(saved.unlockedAchievements) ? saved.unlockedAchievements : this.unlockedAchievements;
      this.evolvedSkills = Array.isArray(saved.evolvedSkills) ? saved.evolvedSkills : this.evolvedSkills;
      this.skillState = saved.skillState ? { relentlessUsedWeek: '', momentumStack: 0, questTypeUsage: { STR: 0, AGI: 0, INT: 0, Discipline: 0, Endurance: 0 }, ...saved.skillState } : { relentlessUsedWeek: '', momentumStack: 0, questTypeUsage: { STR: 0, AGI: 0, INT: 0, Discipline: 0, Endurance: 0 } };
      this.chainProgress = saved.chainProgress ? { combat_path: 0, fitness_path: 0, mind_path: 0, hidden_path: 0, ...saved.chainProgress } : this.chainProgress;
      this.hiddenQuests = Array.isArray(saved.hiddenQuests) ? saved.hiddenQuests : this.hiddenQuests;
      this.adaptive = saved.adaptive ? { ...this.defaultAdaptiveState(), ...saved.adaptive } : this.adaptive;
    } else if (legacyPlayer) {
      this.level = legacyPlayer.level ?? this.level;
      this.exp = legacyPlayer.xp ?? this.exp;
      this.points = legacyPlayer.points ?? this.points;
      this.stats = this.normalizeStatsObject(legacyPlayer.stats || {
        STR: legacyPlayer.str ?? 5,
        AGI: legacyPlayer.agi ?? 5,
        INT: legacyPlayer.int ?? 5,
        Discipline: legacyPlayer.discipline ?? legacyPlayer.dis ?? 5,
        Endurance: legacyPlayer.endurance ?? legacyPlayer.end ?? 5
      });
      this.saveSystemData();
    } else {
      this.points = parseInt(localStorage.getItem('points')) || 0;
    }

    if (this.shouldRegenerateDailyQuests()) {
      this.recordMissedDailyQuests();
      this.regenerateDailyQuestsWithRarity();
      this.lastQuestDay = this.getTodayDate();
      this.updateAdaptivePerformance({ offered: this.dailyQuests.length });
    }

    if (this.shouldRegenerateWeeklyQuests()) {
      this.recordMissedWeeklyQuests();
      this.regenerateWeeklyQuests();
      this.lastWeeklyWeek = this.getCurrentWeekKey();
      this.updateAdaptivePerformance({ offered: this.weeklyQuests.length });
    }

    this.chainPool = [
      {
        id: 'combat_path',
        name: 'Combat Path',
        rewardSummary: 'XP · Points · Combat title · Skill chance',
        stages: [
          { id: 'combat_stage_1', title: 'Complete 3 rounds of shadowboxing', xp: 40, points: 10, stats: { STR: 3 }, rarity: 'common' },
          { id: 'combat_stage_2', title: 'Complete footwork drills', xp: 45, points: 12, stats: { AGI: 4 }, rarity: 'common' },
          { id: 'combat_stage_3', title: 'Complete a combat conditioning workout', xp: 55, points: 14, stats: { Endurance: 5 }, rarity: 'uncommon' },
          { id: 'combat_stage_4', title: 'Complete multiple combat quests', xp: 80, points: 20, stats: { STR: 6, AGI: 4 }, rarity: 'rare' }
        ],
        completionReward: { title: 'Combat Commander', titleId: 'combat_commander', skillChance: 0.25 }
      },
      {
        id: 'fitness_path',
        name: 'Fitness Path',
        rewardSummary: 'XP · Points · AGI/Endurance rewards',
        stages: [
          { id: 'fitness_stage_1', title: 'Walk or jog', xp: 30, points: 8, stats: { Endurance: 3 }, rarity: 'common' },
          { id: 'fitness_stage_2', title: 'Run a distance goal', xp: 50, points: 12, stats: { Endurance: 4 }, rarity: 'common' },
          { id: 'fitness_stage_3', title: 'Complete endurance training', xp: 65, points: 15, stats: { Endurance: 5 }, rarity: 'rare' },
          { id: 'fitness_stage_4', title: 'Complete multiple fitness quests', xp: 85, points: 22, stats: { AGI: 4, Endurance: 5 }, rarity: 'rare' }
        ],
        completionReward: { stats: { AGI: 2, Endurance: 2 }, title: 'Endurance Champion', titleId: 'endurance_champion' }
      },
      {
        id: 'mind_path',
        name: 'Mind Path',
        rewardSummary: 'XP · Points · INT rewards',
        stages: [
          { id: 'mind_stage_1', title: 'Read pages', xp: 30, points: 8, stats: { INT: 3 }, rarity: 'common' },
          { id: 'mind_stage_2', title: 'Complete a focused study session', xp: 45, points: 12, stats: { INT: 4 }, rarity: 'common' },
          { id: 'mind_stage_3', title: 'Play strategic chess matches', xp: 55, points: 14, stats: { INT: 5 }, rarity: 'uncommon' },
          { id: 'mind_stage_4', title: 'Complete multiple intelligence quests', xp: 80, points: 20, stats: { INT: 6 }, rarity: 'rare' }
        ],
        completionReward: { stats: { INT: 2 }, title: 'Mind Sage', titleId: 'mind_sage' }
      },
      {
        id: 'hidden_path',
        name: 'Hidden Path',
        rewardSummary: 'Epic XP · Points · Legendary reward',
        stages: [
          { id: 'hidden_stage_1', title: 'Unlock the hidden chain by completing all main paths', xp: 120, points: 30, stats: { INT: 5, STR: 5, Endurance: 5 }, rarity: 'epic' }
        ],
        completionReward: { title: 'Pathbreaker', titleId: 'pathbreaker' }
      }
    ];

    this.majorQuests = [
      { id: 'combat_5_shadowboxing', title: 'Complete 5 shadowboxing sessions', desc: 'Begin the Combat path with shadowboxing intensity.', xp: 250, points: 30, stats: { STR: 5 }, rarity: 'common', unlockHint: 'Start with 5 quests or level 3.' },
      { id: 'combat_15_shadowboxing', title: 'Complete 15 shadowboxing sessions', desc: 'Rise through your combat conditioning.', xp: 400, points: 45, stats: { STR: 8 }, rarity: 'rare', unlockCondition: sys => sys.isMajorCompleted('combat_5_shadowboxing') },
      { id: 'combat_10_footwork', title: 'Complete 10 footwork drills', desc: 'Sharpen your movement and offense.', xp: 380, points: 42, stats: { AGI: 7 }, rarity: 'rare', unlockCondition: sys => sys.isMajorCompleted('combat_5_shadowboxing') },
      { id: 'combat_5_conditioning', title: 'Complete 5 combat conditioning workouts', desc: 'Build strength through focused combat routines.', xp: 390, points: 44, stats: { Endurance: 7 }, rarity: 'rare', unlockCondition: sys => sys.isMajorCompleted('combat_5_shadowboxing') },
      { id: 'combat_30_quests', title: 'Complete 30 combat quests', desc: 'Prove your dominance with sustained training.', xp: 520, points: 60, stats: { STR: 10, AGI: 5 }, rarity: 'epic', unlockCondition: sys => sys.isMajorCompleted('combat_15_shadowboxing') || sys.isMajorCompleted('combat_10_footwork') || sys.isMajorCompleted('combat_5_conditioning') },
      { id: 'combat_50_quests', title: 'Complete 50 combat quests', desc: 'Fight through adversity and emerge stronger.', xp: 650, points: 80, stats: { STR: 12, AGI: 6 }, rarity: 'legendary', unlockCondition: sys => sys.isMajorCompleted('combat_30_quests') },
      { id: 'combat_100_quests', title: 'Complete 100 combat quests', desc: 'Become a relentless combat force.', xp: 820, points: 100, stats: { STR: 15, AGI: 8 }, rarity: 'mythic', unlockCondition: sys => sys.isMajorCompleted('combat_50_quests') },
      { id: 'combat_elite_challenge', title: 'Complete elite combat challenges', desc: 'Face the toughest combat trials.', xp: 950, points: 120, stats: { STR: 18, AGI: 10 }, rarity: 'mythic', unlockCondition: sys => sys.isMajorCompleted('combat_100_quests'), rewardTitleId: 'void_striker', rewardSkillId: 'elite_hunter', rarityBoost: 0.05 },

      { id: 'fitness_3_miles', title: 'Run 3 total miles', desc: 'Start the Fitness path with a solid run.', xp: 240, points: 28, stats: { Endurance: 5 }, rarity: 'common', unlockHint: 'Begin by moving consistently.' },
      { id: 'fitness_10_miles', title: 'Run 10 total miles', desc: 'Push distance to a stronger level.', xp: 400, points: 50, stats: { Endurance: 8 }, rarity: 'rare', unlockCondition: sys => sys.isMajorCompleted('fitness_3_miles') },
      { id: 'fitness_endurance_training', title: 'Complete endurance training', desc: 'Train your body to sustain longer effort.', xp: 420, points: 52, stats: { Endurance: 9 }, rarity: 'rare', unlockCondition: sys => sys.isMajorCompleted('fitness_3_miles') },
      { id: 'fitness_speed_quests', title: 'Complete speed-focused quests', desc: 'Build quickness and explosive energy.', xp: 430, points: 54, stats: { AGI: 8 }, rarity: 'rare', unlockCondition: sys => sys.isMajorCompleted('fitness_3_miles') },
      { id: 'fitness_25_miles', title: 'Run 25 total miles', desc: 'Extend your endurance through pacing.', xp: 600, points: 72, stats: { Endurance: 11 }, rarity: 'epic', unlockCondition: sys => sys.isMajorCompleted('fitness_10_miles') || sys.isMajorCompleted('fitness_endurance_training') || sys.isMajorCompleted('fitness_speed_quests') },
      { id: 'fitness_50_miles', title: 'Run 50 total miles', desc: 'Climb to an elite endurance milestone.', xp: 760, points: 92, stats: { Endurance: 14 }, rarity: 'legendary', unlockCondition: sys => sys.isMajorCompleted('fitness_25_miles') },
      { id: 'fitness_advanced_endurance', title: 'Complete advanced endurance challenges', desc: 'Master endurance through demanding routines.', xp: 900, points: 110, stats: { Endurance: 16, AGI: 5 }, rarity: 'mythic', unlockCondition: sys => sys.isMajorCompleted('fitness_50_miles'), rewardTitleId: 'storm_chaser', rewardSkillId: 'fate_breaker', rarityBoost: 0.04 },

      { id: 'mind_100_pages', title: 'Read 100 pages', desc: 'Begin the Mind path with knowledge growth.', xp: 220, points: 26, stats: { INT: 5 }, rarity: 'common', unlockHint: 'Read regularly and focus on learning.' },
      { id: 'mind_300_pages', title: 'Read 300 pages', desc: 'Develop a deep habit of study and reading.', xp: 380, points: 48, stats: { INT: 8 }, rarity: 'rare', unlockCondition: sys => sys.isMajorCompleted('mind_100_pages') },
      { id: 'mind_win_chess', title: 'Win chess matches', desc: 'Improve strategy through competitive play.', xp: 410, points: 50, stats: { INT: 9 }, rarity: 'rare', unlockCondition: sys => sys.isMajorCompleted('mind_100_pages') },
      { id: 'mind_study_quests', title: 'Complete study quests', desc: 'Finish targeted intellectual missions.', xp: 420, points: 52, stats: { INT: 9 }, rarity: 'rare', unlockCondition: sys => sys.isMajorCompleted('mind_100_pages') },
      { id: 'mind_1000_pages', title: 'Read 1000 pages', desc: 'Sustain a long-term knowledge pursuit.', xp: 620, points: 74, stats: { INT: 12 }, rarity: 'epic', unlockCondition: sys => sys.isMajorCompleted('mind_300_pages') || sys.isMajorCompleted('mind_win_chess') || sys.isMajorCompleted('mind_study_quests') },
      { id: 'mind_advanced_intelligence', title: 'Complete advanced intelligence challenges', desc: 'Tackle demanding mental training.', xp: 780, points: 94, stats: { INT: 15 }, rarity: 'legendary', unlockCondition: sys => sys.isMajorCompleted('mind_1000_pages'), rewardTitleId: 'arcane_strategist', rarityBoost: 0.03 },
      { id: 'mind_mastery', title: 'Achieve mental mastery', desc: 'Become a leading strategist with relentless study.', xp: 920, points: 112, stats: { INT: 18, Discipline: 5 }, rarity: 'mythic', unlockCondition: sys => sys.isMajorCompleted('mind_advanced_intelligence'), rewardSkillId: 'focused_mind' },

      { id: 'discipline_7_streak', title: 'Reach a 7-day streak', desc: 'Start the Discipline path with consistency.', xp: 230, points: 28, stats: { Discipline: 5 }, rarity: 'common', unlockHint: 'Keep your streak alive for one week.' },
      { id: 'discipline_14_streak', title: 'Reach a 14-day streak', desc: 'Double down on habit persistence.', xp: 390, points: 50, stats: { Discipline: 9 }, rarity: 'rare', unlockCondition: sys => sys.isMajorCompleted('discipline_7_streak') },
      { id: 'discipline_30_streak', title: 'Reach a 30-day streak', desc: 'Demonstrate sustained discipline.', xp: 620, points: 78, stats: { Discipline: 14 }, rarity: 'epic', unlockCondition: sys => sys.isMajorCompleted('discipline_14_streak') },
      { id: 'discipline_consistency', title: 'Complete consistency challenges', desc: 'Master a disciplined routine across tasks.', xp: 780, points: 96, stats: { Discipline: 16, Endurance: 4 }, rarity: 'legendary', unlockCondition: sys => sys.isMajorCompleted('discipline_30_streak') },
      { id: 'discipline_legend', title: 'Become a discipline legend', desc: 'Becoming a lasting model of consistency.', xp: 930, points: 118, stats: { Discipline: 18, INT: 5 }, rarity: 'mythic', unlockCondition: sys => sys.isMajorCompleted('discipline_consistency'), rewardTitleId: 'emperor_of_discipline', rewardSkillId: 'relentless', rareQuestBoost: 0.03 }
    ];

    this.checkTitleUnlocks();
    this.checkSkillUnlocks();
    this.checkSkillEvolutions();
    this.checkHiddenQuestUnlocks();
    this.checkAchievementUnlocks();
    this.saveSystemData();

    this.render();
    this.cleanupDailyStorage();
    this.cleanupWeeklyStorage();
    this.renderQuests();
    this.addLog('System initialized. Welcome, Player.');
    this.systemLog('SYSTEM ONLINE — Initialization complete');
    this.notify('System Activated');

    this.setupTabs();
    this.setupFeedback();
    this.setupRefreshButton();
    this.renderTitleInventory();
  }

  expNeeded(){
    return Math.floor(this.base * Math.pow(1.15, this.level-1));
  }

  addLog(text){
    const el = document.createElement('div');
    el.textContent = `[${new Date().toLocaleTimeString()}] ${text}`;
    this.logEl.prepend(el);
  }

  notify(text){
    const el = document.createElement('div');
    el.textContent = text;
    this.notifEl.prepend(el);
    setTimeout(()=>{ el.remove(); }, 7000);
  }

  gainExp(amount){
    this.exp += amount;
    this.addLog(`Gained ${amount} EXP.`);
    this.checkLevel();
    this.render();
    this.saveSystemData();
  }

  checkLevel(){
    let needed = this.expNeeded();
    while(this.exp >= needed){
      this.exp -= needed;
      this.level += 1;
      this.onLevelUp();
      needed = this.expNeeded();
    }
  }

  onLevelUp(){
    this.addLog(`System: Level Up! Reached level ${this.level}`);
    this.systemLog(`EVOLUTION CONFIRMED — Level ${this.level}`);
    this.notify(`LEVEL UP — ${this.level}`);
    // small passive stat growth
    this.stats.STR += 1;
    this.stats.AGI += Math.floor(this.level/2);
    this.stats.INT += Math.floor(this.level/3);
    this.showPop(`EVOLUTION LEVEL ${this.level}`);
    this.renderStats();
    this.checkAchievementUnlocks();
    this.checkSkillEvolutions();
  }

  showPop(text){
    const div = document.createElement('div');
    div.className = 'lvl-pop';
    div.textContent = text;
    document.body.appendChild(div);
    setTimeout(()=>div.remove(),1800);
  }

  render(){
    document.getElementById('level').textContent = this.level;
    document.getElementById('exp').textContent = this.exp;
    document.getElementById('expNeeded').textContent = this.expNeeded();
    const pct = Math.min(100, Math.floor((this.exp/this.expNeeded())*100));
    document.getElementById('expFill').style.width = pct + '%';
    this.renderStats();
    this.renderPoints();
    this.renderStreak();
    this.renderAnalysis();
    this.renderQuestChains();
    this.renderHiddenQuests();
    this.renderSkillInventory();
    this.renderAchievements();
  }

  renderStats(){
    document.getElementById('str').textContent = this.stats.STR;
    document.getElementById('agi').textContent = this.stats.AGI;
    document.getElementById('int').textContent = this.stats.INT;
    document.getElementById('discipline').textContent = this.stats.Discipline;
    document.getElementById('endurance').textContent = this.stats.Endurance;
    this.updatePlayerTitle();
  }

  updatePlayerTitle(){
    const el = document.getElementById('playerTitle');
    if(!el) return;
    const title = this.equippedTitle || this.calculateTitle();
    el.textContent = `— ${title}`;
  }

  getSkillById(id){
    return skillPool.find(s => s.id === id);
  }

  isSkillUnlocked(id){
    return Array.isArray(this.unlockedSkills) && this.unlockedSkills.includes(id);
  }

  unlockSkill(id){
    if(!this.isSkillUnlocked(id)){
      this.unlockedSkills.push(id);
      const skill = this.getSkillById(id);
      if(skill) this.addLog(`Skill unlocked: ${skill.name}`);
      this.saveSystemData();
      this.renderSkillInventory();
    }
  }

  checkSkillUnlocks(){
    skillPool.forEach(skill => {
      if(this.isSkillUnlocked(skill.id)) return;
      if(skill.condition && skill.condition(this)){
        this.unlockSkill(skill.id);
      }
    });
  }

  getSkillEvolutionById(id){
    return skillEvolutionPool.find(e => e.id === id);
  }

  isSkillEvolutionUnlocked(id){
    return Array.isArray(this.evolvedSkills) && this.evolvedSkills.includes(id);
  }

  unlockSkillEvolution(id){
    if(this.isSkillEvolutionUnlocked(id)) return;
    const evolution = this.getSkillEvolutionById(id);
    if(!evolution) return;
    this.evolvedSkills.push(id);
    const msg = Math.random() < 0.5 ? 'SKILL EVOLUTION DETECTED' : 'HIDDEN POTENTIAL AWAKENED';
    this.systemLog(`${msg} — ${evolution.name}`);
    this.notify(`${msg} — ${evolution.name}`);
    this.addLog(`Skill evolved: ${evolution.name}`);
    this.renderSkillInventory();
    this.renderAnalysis();
    this.saveSystemData();
  }

  checkSkillEvolutions(){
    skillEvolutionPool.forEach(evolution => {
      if(this.isSkillEvolutionUnlocked(evolution.id)) return;
      if(typeof evolution.condition === 'function' && evolution.condition(this)){
        this.unlockSkillEvolution(evolution.id);
      }
    });
  }

  getSkillDisplayInfo(skill){
    const evolution = skillEvolutionPool.find(e => e.baseId === skill.id && this.isSkillEvolutionUnlocked(e.id));
    const latestEvolution = skillEvolutionPool.filter(e => e.baseId === skill.id && this.isSkillEvolutionUnlocked(e.id)).slice(-1)[0];
    const isUnlocked = this.isSkillUnlocked(skill.id);
    if(!isUnlocked) return { name: '???????', description: skill.requirement, note: 'Locked' };
    if(latestEvolution){
      return { name: latestEvolution.name, description: latestEvolution.description, note: 'Evolved' };
    }
    return { name: skill.name, description: skill.description, note: 'Base' };
  }

  renderSkillInventory(){
    const container = document.getElementById('skillInventory');
    if(!container) return;
    container.innerHTML = '';
    skillPool.forEach(skill => {
      const item = document.createElement('div');
      item.className = 'quest';
      item.classList.add(`rarity-${skill.rarity}`);
      const display = this.getSkillDisplayInfo(skill);
      item.innerHTML = `
        <div style="font-weight:700">${display.name} <span class="rarity-badge">${skill.rarity.toUpperCase()}</span></div>
        <div style="font-size:12px;color:var(--muted)">${display.description}</div>
        <div style="font-size:11px;color:var(--accent)">${display.note === 'Evolved' ? 'Hidden evolution awakened' : (display.note === 'Base' ? 'Base form' : 'Locked') }</div>
      `;
      container.appendChild(item);
    });
  }

  getChainById(id){
    return Array.isArray(this.chainPool) ? this.chainPool.find(chain => chain.id === id) : null;
  }

  isChainComplete(id){
    const chain = this.getChainById(id);
    if(!chain) return false;
    return (this.chainProgress[id] || 0) >= chain.stages.length;
  }

  getCurrentChainStage(chain){
    const progress = this.chainProgress[chain.id] || 0;
    return chain.stages[progress] || null;
  }

  adjustChainStage(stage){
    if(!stage) return stage;
    const difficulty = Math.max(0, this.adaptive.difficultyModifier || 0);
    const factor = 1 + difficulty * 0.04;
    const adjusted = { ...stage, stats: { ...stage.stats } };
    adjusted.xp = Math.round(stage.xp * factor);
    adjusted.points = Math.round(stage.points * factor);
    for(const stat in adjusted.stats){
      adjusted.stats[stat] = Math.max(1, Math.round(stage.stats[stat] * factor));
    }
    return adjusted;
  }

  completeChainStage(chainId){
    const chain = this.getChainById(chainId);
    if(!chain) return;
    const stageIndex = this.chainProgress[chainId] || 0;
    const stage = chain.stages[stageIndex];
    if(!stage) return;

    const adjusted = this.adjustChainStage(stage);
    this.gainExp(adjusted.xp);
    this.points += adjusted.points;
    for(const k in adjusted.stats){
      if(this.stats[k] === undefined) this.stats[k] = 0;
      this.stats[k] += adjusted.stats[k];
    }

    this.chainProgress[chainId] = stageIndex + 1;
    this.addLog(`Chain progress: ${chain.name} stage ${stageIndex + 1} completed.`);
    this.systemLog(`CHAIN EVENT — ${chain.name} stage completed.`);
    this.checkSkillEvolutions();

    if(this.chainProgress[chainId] >= chain.stages.length){
      const reward = chain.completionReward || {};
      if(reward.titleId){
        const title = this.getTitleById(reward.titleId);
        if(title){
          this.unlockTitle(reward.titleId);
          this.addLog(`Chain complete: unlocked title ${reward.title}.`);
        }
      }
      if(reward.stats){
        for(const stat in reward.stats){
          if(this.stats[stat] === undefined) this.stats[stat] = 0;
          this.stats[stat] += reward.stats[stat];
        }
      }
      if(chainId === 'combat_path' && reward.skillChance){
        if(Math.random() < reward.skillChance){
          this.unlockSkill('lucky_roll');
          this.addLog('Combat Path completion granted a rare skill.');
        }
      }
      if(chainId === 'hidden_path'){
        this.addLog('Hidden path conquered. Legendary reward claimed.');
      }
    }

    if(chainId !== 'hidden_path' && this.isChainComplete('combat_path') && this.isChainComplete('fitness_path') && this.isChainComplete('mind_path')){
      this.addLog('All main paths complete — hidden chain unlocked.');
    }

    this.checkTitleUnlocks();
    this.checkSkillUnlocks();
    this.checkSkillEvolutions();
    this.checkHiddenQuestUnlocks();
    this.checkAchievementUnlocks();
    this.checkSkillEvolutions();
    this.render();
    this.saveSystemData();
  }

  renderQuestChains(){
    const container = document.getElementById('chainInventory');
    if(!container) return;
    if(!Array.isArray(this.chainPool)) return;
    container.innerHTML = '';
    this.chainPool.forEach(chain => {
      const progress = this.chainProgress[chain.id] || 0;
      const complete = this.isChainComplete(chain.id);
      const currentStage = this.getCurrentChainStage(chain);
      const lockedHidden = chain.id === 'hidden_path' && !(this.isChainComplete('combat_path') && this.isChainComplete('fitness_path') && this.isChainComplete('mind_path'));
      const item = document.createElement('div');
      item.className = 'quest';
      item.classList.add(`rarity-${currentStage ? currentStage.rarity : 'common'}`);
      const header = `
        <div style="font-weight:700">${chain.name} <span class="rarity-badge">${chain.rewardSummary}</span></div>
        <div style="font-size:12px;color:var(--muted)">Progress: ${Math.min(progress, chain.stages.length)} / ${chain.stages.length}${complete ? ' — Completed' : ''}</div>
      `;
      item.innerHTML = header;

      chain.stages.forEach((stage, idx) => {
        const stageComplete = idx < progress;
        const stageLocked = idx !== progress;
        const stageLine = document.createElement('div');
        stageLine.style.marginTop = '8px';
        stageLine.innerHTML = `<div style="font-size:12px;color:${stageComplete ? '#8adb7f' : stageLocked ? 'var(--muted)' : '#fff'}">${stageComplete ? '✓' : stageLocked ? '●' : '▶'} Stage ${idx + 1}: ${stage.title} — ${stage.xp} XP, ${stage.points} pts</div>`;
        item.appendChild(stageLine);
      });

      if(lockedHidden){
        const lockLine = document.createElement('div');
        lockLine.style.marginTop = '10px';
        lockLine.style.fontSize = '12px';
        lockLine.style.color = 'var(--muted)';
        lockLine.textContent = 'Hidden chain locked until all main paths are complete.';
        item.appendChild(lockLine);
      } else if(!complete && currentStage){
        const btn = document.createElement('button');
        btn.className = 'quest-btn';
        btn.textContent = `Complete Stage ${progress + 1}`;
        btn.disabled = lockedHidden;
        btn.addEventListener('click', () => this.completeChainStage(chain.id));
        item.appendChild(btn);
      }

      if(complete){
        const doneLine = document.createElement('div');
        doneLine.style.marginTop = '10px';
        doneLine.style.fontSize = '12px';
        doneLine.style.color = '#8adb7f';
        doneLine.textContent = 'Chain fully completed.';
        item.appendChild(doneLine);
      }

      container.appendChild(item);
    });
  }

  getSkillRewardModifiers(q, type){
    const active = {
      xpMult: 0,
      pointsMult: 0,
      statMult: {},
      nextQuestBoost: 0,
      bossBonus: 0,
      hiddenQuestBoost: 0,
      rarityUpgrade: 0
    };

    if(this.isSkillUnlocked('quick_learner')) active.xpMult += 0.05;
    if(this.isSkillEvolutionUnlocked('elite_learner')) active.xpMult += 0.02;
    if(this.isSkillEvolutionUnlocked('master_scholar')) active.xpMult += 0.02;
    if(this.isSkillUnlocked('steady_progress')) active.pointsMult += 0.05;
    if(this.isSkillUnlocked('combat_instinct') && ['STR','AGI'].includes(Object.keys(q.stats || {})[0])){
      active.xpMult += 0.05;
      active.pointsMult += 0.05;
    }
    if(this.isSkillEvolutionUnlocked('battle_awareness')) active.xpMult += 0.02;
    if(this.isSkillEvolutionUnlocked('apex_predator')) active.xpMult += 0.02;
    if(this.isSkillUnlocked('elite_hunter') && (type === 'major' || q.id.includes('_boss'))){
      active.xpMult += 0.1;
      active.pointsMult += 0.05;
    }
    if(this.isSkillUnlocked('ascension') && ['rare','epic'].includes(q.rarity)){
      active.xpMult += 0.07;
      active.pointsMult += 0.05;
    }
    if(this.isSkillUnlocked('momentum') && this.skillState.momentumStack > 0){
      active.xpMult += 0.03;
      active.pointsMult += 0.03;
      active.statMult = { all: 0.03 };
      this.skillState.momentumStack = 0;
    }
    const statKey = Object.keys(q.stats || {})[0];
    if(this.isSkillUnlocked('focused_mind') && statKey === 'INT') active.statMult.INT = (active.statMult.INT || 0) + 0.05;
    if(this.isSkillUnlocked('iron_will_skill') && statKey === 'Discipline') active.statMult.Discipline = (active.statMult.Discipline || 0) + 0.05;
    if(this.isSkillEvolutionUnlocked('unshaken_mind')) active.statMult.Discipline = (active.statMult.Discipline || 0) + 0.02;
    if(this.isSkillEvolutionUnlocked('absolute_resolve')) active.statMult.Discipline = (active.statMult.Discipline || 0) + 0.02;
    if(this.isSkillUnlocked('swift_step') && statKey === 'AGI') active.statMult.AGI = (active.statMult.AGI || 0) + 0.05;
    if(this.isSkillEvolutionUnlocked('phantom_runner')) active.statMult.AGI = (active.statMult.AGI || 0) + 0.02;
    if(this.isSkillEvolutionUnlocked('void_runner')) active.statMult.AGI = (active.statMult.AGI || 0) + 0.02;
    if(this.isSkillEvolutionUnlocked('fate_breaker')) active.hiddenQuestBoost += 0.03;
    if(this.isSkillEvolutionUnlocked('destiny_override')) active.hiddenQuestBoost += 0.02;
    if(this.isSkillUnlocked('system_override')) active.rarityUpgrade += 0.06;

    return active;
  }

  maybeUpgradeQuestRarity(q){
    if(!this.isSkillUnlocked('system_override')) return q;
    if(Math.random() >= 0.06) return q;
    const rarityOrder = ['common','uncommon','rare','epic'];
    const currentIndex = rarityOrder.indexOf(q.rarity);
    if(currentIndex < 0 || currentIndex === rarityOrder.length - 1) return q;
    q.rarity = rarityOrder[currentIndex + 1];
    q.xp = Math.round(q.xp * 1.08);
    if(q.points) q.points = Math.round(q.points * 1.08);
    return q;
  }

  calculateTitle(){
    const stats = this.stats;
    const max = Math.max(stats.STR, stats.AGI, stats.INT, stats.Discipline, stats.Endurance);
    const avg = (stats.STR + stats.AGI + stats.INT + stats.Discipline + stats.Endurance) / 5;
    const variance = Math.sqrt(((stats.STR - avg)**2 + (stats.AGI - avg)**2 + (stats.INT - avg)**2 + (stats.Discipline - avg)**2 + (stats.Endurance - avg)**2) / 5);
    
    if(variance < 2) return '— Adaptive Unit';
    if(stats.STR === max) return '— Brawler';
    if(stats.AGI === max) return '— Swift Striker';
    if(stats.INT === max) return '— Strategist';
    if(stats.Endurance === max) return '— Endurance Unit';
    if(stats.Discipline === max) return '— Iron Will';
    return '— Adventurer';
  }

  loadStreak(){
    const data = localStorage.getItem('streak');
    if(!data) return { current: 0, lastDate: '' };
    return JSON.parse(data);
  }

  saveStreak(){
    localStorage.setItem('streak', JSON.stringify(this.streak));
  }

  updateStreak(){
    const today = new Date().toISOString().slice(0,10);
    if(this.streak.lastDate === today) return;
    if(this.streak.lastDate === ''){
      this.streak.current = 1;
    } else {
      const lastDate = new Date(this.streak.lastDate);
      const todayDate = new Date(today);
      const dayDiff = Math.floor((todayDate - lastDate) / (1000 * 60 * 60 * 24));
      if(dayDiff === 1) {
        this.streak.current += 1;
      } else {
        const currentWeek = this.getCurrentWeekKey();
        if(this.isSkillUnlocked('relentless') && this.skillState.relentlessUsedWeek !== currentWeek){
          this.skillState.relentlessUsedWeek = currentWeek;
          this.addLog('Relentless protection engaged: streak preserved for the week.');
          this.saveSystemData();
        } else {
          this.streak.current = 1;
        }
      }
    }
    this.streak.lastDate = today;
    this.saveStreak();
    this.renderStreak();
    this.checkAchievementUnlocks();
    this.checkSkillEvolutions();
  }

  renderStreak(){
    const el = document.getElementById('streak');
    if(el) el.textContent = this.streak.current;
  }

  renderAnalysis(){
    const el = document.getElementById('systemAnalysis');
    if(!el) return;
    const analysis = this.adaptive || {};
    const completionRate = analysis.totalQuestsOffered > 0 ? Math.round((analysis.totalQuestsCompleted / analysis.totalQuestsOffered) * 100) : 0;
    const avg = analysis.daysTracked > 0 ? (analysis.totalQuestsCompleted / analysis.daysTracked).toFixed(1) : '0.0';
    const unlockedSkillCount = Array.isArray(this.unlockedSkills) ? this.unlockedSkills.length : 0;
    el.innerHTML = `
      <div style="margin-bottom:8px;font-weight:700">${analysis.feedbackMessage || 'Adaptive system monitoring...'}</div>
      <div style="font-size:12px;line-height:1.4">
        Equipped Title: ${this.equippedTitle || 'None'}<br>
        Active Skills: ${unlockedSkillCount}<br>
        Completion Rate: ${completionRate}%<br>
        Avg quests/day: ${avg}<br>
        Missed Quests: ${analysis.missedQuests || 0}<br>
        Boss/Major Wins: ${analysis.bossMajorCompleted || 0}
      </div>
    `;
  }

  defaultAdaptiveState(){
    return {
      totalQuestsOffered: 0,
      totalQuestsCompleted: 0,
      missedQuests: 0,
      bossMajorCompleted: 0,
      daysTracked: 0,
      difficultyModifier: 0,
      rarityBias: 0,
      feedbackMessage: 'System analysis active.',
      lastUpdate: this.getTodayDate(),
      recentPerformance: []
    };
  }

  systemLog(msg){
    if(!this.systemLogEl) return;
    const el = document.createElement('div');
    el.textContent = `[${new Date().toLocaleTimeString()}] ${msg}`;
    this.systemLogEl.prepend(el);
  }

  renderPoints(){
    const el = document.getElementById('points');
    if(el) el.textContent = this.points;
  }

  getTodayDate(){
    return new Date().toISOString().slice(0,10);
  }

  getCurrentWeekKey(){
    const today = new Date();
    const weekStart = new Date(today);
    weekStart.setHours(0,0,0,0);
    weekStart.setDate(weekStart.getDate() - weekStart.getDay());
    return weekStart.toISOString().slice(0,10);
  }

  shouldRegenerateDailyQuests(){
    const today = this.getTodayDate();
    return !this.lastQuestDay || this.lastQuestDay !== today || !Array.isArray(this.dailyQuests) || this.dailyQuests.length === 0;
  }

  shouldRegenerateWeeklyQuests(){
    const currentWeek = this.getCurrentWeekKey();
    return !this.lastWeeklyWeek || this.lastWeeklyWeek !== currentWeek || !Array.isArray(this.weeklyQuests) || this.weeklyQuests.length < 3;
  }

  isWeeklyCompleted(id){
    return localStorage.getItem(`weekly_${id}`) === this.getCurrentWeekKey();
  }

  recordMissedDailyQuests(){
    const missed = Array.isArray(this.dailyQuests) ? this.dailyQuests.filter(q => !this.isDailyCompletedToday(q.id)).length : 0;
    if(missed > 0) this.updateAdaptivePerformance({ missed });
  }

  recordMissedWeeklyQuests(){
    const missed = Array.isArray(this.weeklyQuests) ? this.weeklyQuests.filter(q => !this.isWeeklyCompleted(q.id)).length : 0;
    if(missed > 0) this.updateAdaptivePerformance({ missed });
  }

  updateAdaptivePerformance({ completed = 0, offered = 0, missed = 0, bossMajor = 0 }){
    const state = this.adaptive;
    state.totalQuestsOffered += offered;
    state.totalQuestsCompleted += completed;
    state.missedQuests += missed;
    state.bossMajorCompleted += bossMajor;
    const today = this.getTodayDate();
    if(state.lastUpdate !== today){
      state.daysTracked += 1;
      state.lastUpdate = today;
    }
    state.recentPerformance.unshift({ date: today, completed, missed, bossMajor });
    if(state.recentPerformance.length > 7) state.recentPerformance.pop();
    this.applyAdaptiveAdjustments();
    this.saveSystemData();
    this.renderAnalysis();
  }

  applyAdaptiveAdjustments(){
    const state = this.adaptive;
    const completionRate = state.totalQuestsOffered > 0 ? state.totalQuestsCompleted / state.totalQuestsOffered : 0;
    const recentCompleted = state.recentPerformance.reduce((sum, item) => sum + item.completed, 0);
    const recentOffered = state.recentPerformance.reduce((sum, item) => sum + (item.completed + item.missed), 0) || 1;
    const recentRate = recentCompleted / recentOffered;

    const targetBias = Math.max(-0.4, Math.min(0.4, recentRate - 0.65));
    state.rarityBias = targetBias * 0.6;
    state.difficultyModifier = Math.max(-1, Math.min(2, Math.round((recentRate - 0.6) * 3)));

    if(recentRate >= 0.75 && completionRate >= 0.7){
      state.feedbackMessage = 'Performance Rising — difficulty increasing.';
      this.systemLog('Adaptive system increasing challenge.');
    } else if(recentRate < 0.45){
      state.feedbackMessage = 'Recovery Mode Active — manageable quests selected.';
      this.systemLog('Adaptive system lowering challenge.');
    } else {
      state.feedbackMessage = 'Stable Progress — rewards and difficulty balanced.';
      this.systemLog('Adaptive system maintaining difficulty.');
    }
  }

  adjustQuestForDifficulty(q){
    const extra = this.adaptive.difficultyModifier;
    if(!extra || !q.stats) return q;
    const adjusted = { ...q, stats: { ...q.stats } };
    for(const stat in adjusted.stats){
      adjusted.stats[stat] = Math.max(1, adjusted.stats[stat] + extra);
    }
    adjusted.xp = Math.round(adjusted.xp * (1 + Math.max(0, extra) * 0.08));
    if(adjusted.points) adjusted.points = Math.round(adjusted.points * (1 + Math.max(0, extra) * 0.08));
    return adjusted;
  }

  pickAdaptiveRarity(pool){
    const bias = this.adaptive.rarityBias || 0;
    const rand = Math.random() * 100 + bias * 20;
    if(rand < 60) return 'common';
    if(rand < 85) return 'uncommon';
    if(rand < 97) return 'rare';
    return 'epic';
  }

  setWeeklyCompleted(id){
    localStorage.setItem(`weekly_${id}`, this.getCurrentWeekKey());
  }

  cleanupWeeklyStorage(){
    const currentWeek = this.getCurrentWeekKey();
    for(const key in localStorage){
      if(key.startsWith('weekly_')){
        if(localStorage.getItem(key) !== currentWeek){
          localStorage.removeItem(key);
        }
      }
    }
  }

  saveSystemData(){
    const payload = {
      level: this.level,
      exp: this.exp,
      points: this.points,
      stats: this.stats,
      dailyQuests: this.dailyQuests,
      weeklyQuests: this.weeklyQuests,
      lastQuestDay: this.lastQuestDay,
      lastWeeklyWeek: this.lastWeeklyWeek,
      unlockedTitles: this.unlockedTitles,
      equippedTitle: this.equippedTitle,
      unlockedSkills: this.unlockedSkills,
      evolvedSkills: this.evolvedSkills,
      skillState: this.skillState,
      chainProgress: this.chainProgress,
      hiddenQuests: this.hiddenQuests,
      unlockedAchievements: this.unlockedAchievements,
      adaptive: this.adaptive
    };
    localStorage.setItem('systemData', JSON.stringify(payload));
  }

  savePoints(){
    this.saveSystemData();
  }

  canFreeRefresh(){
    const lastRefresh = localStorage.getItem('lastRefresh');
    const today = new Date().toISOString().slice(0,10);
    const weekStart = new Date(new Date().setDate(new Date().getDate() - new Date().getDay()));
    const weekStartStr = weekStart.toISOString().slice(0,10);
    const lastRefreshWeek = lastRefresh ? lastRefresh.slice(0,10) : null;
    return !lastRefresh || lastRefreshWeek < weekStartStr;
  }

  refreshQuests(){
    const refreshCost = 15;
    const isFree = this.canFreeRefresh();
    if(!isFree && this.points < refreshCost){
      this.notify(`Need ${refreshCost} points to roll (you have ${this.points})`);
      return;
    }
    if(!isFree){
      this.points -= refreshCost;
      this.savePoints();
      this.addLog(`Spent ${refreshCost} points on System Roll.`);
    } else {
      localStorage.setItem('lastRefresh', new Date().toISOString().slice(0,10));
      this.addLog('Free weekly System Roll used!');
    }
    this.systemRoll();
  }

  systemRoll(){
    const btn = document.getElementById('refreshQuestsBtn');
    if(btn) btn.disabled = true;
    const statusEl = document.getElementById('refreshStatus');
    if(statusEl) statusEl.textContent = 'SYSTEM GENERATING MISSIONS…';
    this.systemLog('RARITY CALIBRATION IN PROGRESS…');
    
    setTimeout(() => {
      this.regenerateDailyQuestsWithRarity();
      this.lastQuestDay = this.getTodayDate();
      this.saveSystemData();
      this.systemLog('DAILY MISSIONS ASSIGNED');
      this.renderQuests();
      if(statusEl) statusEl.textContent = '(Rarity calibration complete)';
      if(btn) btn.disabled = false;
      this.notify('System Roll complete!');
    }, 1200);
  }

  getRandomRarity(){
    const rand = Math.random() * 100;
    if(rand < 60) return 'common';
    if(rand < 85) return 'uncommon';
    if(rand < 97) return 'rare';
    return 'epic';
  }

  selectQuestByRarityFrom(pool, rarity){
    const filtered = pool.filter(q => q.rarity === rarity);
    if(filtered.length === 0){
      return pool[Math.floor(Math.random() * pool.length)] || null;
    }
    return filtered[Math.floor(Math.random() * filtered.length)];
  }

  normalizeStatKey(stat){
    if(!stat) return stat;
    const raw = String(stat).trim();
    const statMap = {
      END: 'Endurance',
      ENDURANCE: 'Endurance',
      end: 'Endurance',
      endurance: 'Endurance',
      DIS: 'Discipline',
      DISC: 'Discipline',
      DISCIPLINE: 'Discipline',
      dis: 'Discipline',
      discipline: 'Discipline',
      STR: 'STR',
      str: 'STR',
      AGI: 'AGI',
      agi: 'AGI',
      INT: 'INT',
      int: 'INT'
    };
    return statMap[raw] || raw;
  }

  normalizeStatsObject(stats){
    if(!stats || typeof stats !== 'object') return { ...this.stats };
    const normalized = {};
    Object.keys(stats).forEach(key => {
      const normalizedKey = this.normalizeStatKey(key);
      if(normalizedKey === 'STR' || normalizedKey === 'AGI' || normalizedKey === 'INT' || normalizedKey === 'Discipline' || normalizedKey === 'Endurance') {
        normalized[normalizedKey] = stats[key];
      }
    });
    return {
      STR: normalized.STR ?? this.stats?.STR ?? 5,
      AGI: normalized.AGI ?? this.stats?.AGI ?? 5,
      INT: normalized.INT ?? this.stats?.INT ?? 5,
      Discipline: normalized.Discipline ?? this.stats?.Discipline ?? 5,
      Endurance: normalized.Endurance ?? this.stats?.Endurance ?? 5
    };
  }

  normalizeQuestList(quests){
    if(!Array.isArray(quests)) return quests;
    return quests.map(q => ({
      ...q,
      stats: this.normalizeStatsObject(q.stats)
    }));
  }

  loadLegacyPlayerData(){
    const legacy = localStorage.getItem('playerData');
    if(!legacy) return null;
    try {
      const parsed = JSON.parse(legacy);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch {
      return null;
    }
  }

  getTitleById(id){
    return titlePool.find(t => t.id === id);
  }

  isTitleUnlocked(id){
    return this.unlockedTitles.includes(id);
  }

  unlockTitle(id){
    if(!this.isTitleUnlocked(id)){
      this.unlockedTitles.push(id);
      const title = this.getTitleById(id);
      if(title) this.addLog(`Title unlocked: ${title.name}`);
      this.saveSystemData();
      this.renderTitleInventory();
    }
  }

  checkTitleUnlocks(){
    titlePool.forEach(title => {
      if(this.isTitleUnlocked(title.id)) return;
      if(typeof title.condition === 'function' && title.condition(this)){
        this.unlockTitle(title.id);
      }
    });
  }

  renderTitleInventory(){
    const container = document.getElementById('titleInventory');
    if(!container) return;
    container.innerHTML = '';
    titlePool.forEach(title => {
      const item = document.createElement('div');
      item.className = 'quest';
      item.classList.add(`rarity-${title.rarity}`);
      const isUnlocked = this.isTitleUnlocked(title.id);
      const isEquipped = this.equippedTitle === title.name;
      item.innerHTML = `
        <div style="font-weight:700">${isUnlocked ? title.name : '???????'} <span class="rarity-badge">${title.rarity.toUpperCase()}</span></div>
        <div style="font-size:12px;color:var(--muted)">${isUnlocked ? (isEquipped ? 'Equipped' : title.unlockHint) : title.unlockHint}</div>
      `;
      const btn = document.createElement('button');
      btn.className = 'quest-btn';
      if(!isUnlocked){
        btn.textContent = 'Locked';
        btn.disabled = true;
      } else if(isEquipped){
        btn.textContent = 'Equipped';
        btn.disabled = true;
      } else {
        btn.textContent = 'Equip';
        btn.addEventListener('click', () => this.equipTitle(title.id));
      }
      item.appendChild(btn);
      container.appendChild(item);
    });
  }

  getAchievementById(id){
    return achievementPool.find(a => a.id === id);
  }

  isAchievementUnlocked(id){
    return Array.isArray(this.unlockedAchievements) && this.unlockedAchievements.includes(id);
  }

  unlockAchievement(id){
    if(this.isAchievementUnlocked(id)) return;
    const achievement = this.getAchievementById(id);
    if(!achievement) return;
    this.unlockedAchievements.push(id);
    if(achievement.rewardXP) this.gainExp(achievement.rewardXP);
    if(achievement.rewardPoints) {
      this.points += achievement.rewardPoints;
      this.addLog(`Gained ${achievement.rewardPoints} points from ${achievement.name}.`);
    }
    if(achievement.rewardTitleId && Math.random() < (achievement.titleChance || 1)) {
      this.unlockTitle(achievement.rewardTitleId);
    }
    if(achievement.rewardSkillId && Math.random() < (achievement.skillChance || 1)) {
      this.unlockSkill(achievement.rewardSkillId);
    }
    this.addLog(`Achievement unlocked: ${achievement.name}`);
    this.systemLog(`BADGE EARNED — ${achievement.name}`);
    this.notify(`Achievement unlocked: ${achievement.name}`);
    this.renderAchievements();
    this.renderPoints();
    this.renderAnalysis();
    this.saveSystemData();
  }

  checkAchievementUnlocks(){
    achievementPool.forEach(achievement => {
      if(this.isAchievementUnlocked(achievement.id)) return;
      if(typeof achievement.condition === 'function' && achievement.condition(this)){
        this.unlockAchievement(achievement.id);
      }
    });
  }

  renderAchievements(){
    const container = document.getElementById('achievementInventory');
    if(!container) return;
    container.innerHTML = '';
    const unlockedCount = Array.isArray(this.unlockedAchievements) ? this.unlockedAchievements.length : 0;
    const summary = document.createElement('div');
    summary.style.fontSize = '12px';
    summary.style.color = 'var(--muted)';
    summary.style.marginBottom = '8px';
    summary.textContent = `Unlocked ${unlockedCount}/${achievementPool.length} achievements`;
    container.appendChild(summary);

    achievementPool.forEach(achievement => {
      const item = document.createElement('div');
      item.className = 'achievement-card';
      const isUnlocked = this.isAchievementUnlocked(achievement.id);
      item.classList.add(isUnlocked ? 'unlocked' : 'locked');
      item.innerHTML = `
        <div class="achievement-badge ${isUnlocked ? 'unlocked' : 'locked'}">${isUnlocked ? (achievement.icon || '◉') : '◼'}</div>
        <div class="achievement-content">
          <div style="font-weight:700">${isUnlocked ? achievement.name : (achievement.hidden ? 'Hidden Achievement' : '???????')} <span class="rarity-badge">${achievement.category.toUpperCase()}</span></div>
          <div class="achievement-meta">${isUnlocked ? achievement.description : (achievement.hint || 'Keep pushing to reveal this badge.')}</div>
          <div class="achievement-meta" style="margin-top:4px">${isUnlocked ? `Reward: ${achievement.rewardXP || 0} XP · ${achievement.rewardPoints || 0} pts` : (achievement.hidden ? 'Silhouette locked — uncover the path.' : `Hint: ${achievement.hint || 'Progress further to unlock this badge.'}`)}</div>
        </div>
      `;
      container.appendChild(item);
    });
  }

  equipTitle(id){
    const title = this.getTitleById(id);
    if(!title || !this.isTitleUnlocked(id)) return;
    this.equippedTitle = title.name;
    this.addLog(`Equipped title: ${title.name}`);
    this.saveSystemData();
    this.renderTitleInventory();
    this.updatePlayerTitle();
    this.renderAnalysis();
  }

  countMajorCompleted(){
    const quests = Array.isArray(this.majorQuests) ? this.majorQuests : [];
    return quests.filter(q => this.isMajorCompleted(q.id)).length;
  }

  dailyCompletedToday(){
    let count = 0;
    const today = this.getTodayDate();
    for(const key in localStorage){
      if(key.startsWith('daily_') && localStorage.getItem(key) === today){
        count += 1;
      }
    }
    return count;
  }

  unlockHiddenQuest(id){
    if(this.hiddenQuests.some(q => q.id === id)) return;
    const definition = hiddenQuestPool.find(h => h.id === id);
    if(!definition) return;
    const hiddenQuest = {
      id: definition.id,
      title: definition.text,
      desc: definition.text,
      xp: definition.xp,
      stats: { [this.normalizeStatKey(definition.stat)]: definition.statGain },
      points: definition.points || Math.max(15, Math.floor(definition.xp / 3)),
      rarity: definition.rarity,
      hiddenRarity: definition.hiddenRarity || 'rare',
      completed: false,
      rewardTitleId: definition.rewardTitleId,
      rewardSkillId: definition.rewardSkillId,
      rareQuestBoost: definition.rareQuestBoost || 0
    };
    this.hiddenQuests.push(hiddenQuest);
    this.saveSystemData();
    this.notify(`UNKNOWN MISSION DETECTED — ${hiddenQuest.title}`);
    this.systemLog('HIDDEN OBJECTIVE DISCOVERED');
    this.addLog(`Hidden quest unlocked: ${hiddenQuest.title}`);
  }

  checkHiddenQuestUnlocks(){
    hiddenQuestPool.forEach(hidden => {
      if(this.hiddenQuests.some(q => q.id === hidden.id)) return;
      if(typeof hidden.unlockCondition !== 'function') return;
      if(hidden.unlockCondition(this)){
        this.unlockHiddenQuest(hidden.id);
      }
    });
  }

  renderHiddenQuests(){
    const container = document.getElementById('hiddenQuests');
    if(!container) return;
    container.innerHTML = '';
    if(this.hiddenQuests.length === 0){
      container.innerHTML = '<div style="font-size:12px;color:var(--muted);">No hidden missions discovered yet.</div>';
      return;
    }
    this.hiddenQuests.forEach(q => {
      const item = document.createElement('div');
      item.className = 'quest';
      item.classList.add(`rarity-${q.hiddenRarity || q.rarity}`);
      const completed = q.completed;
      item.innerHTML = `
        <div style="font-weight:700">${q.title} <span class="rarity-badge">${(q.hiddenRarity || q.rarity).toUpperCase()}</span></div>
        <div style="font-size:12px;color:var(--muted)">${q.desc}</div>
        <div style="font-size:12px;color:var(--muted)">Reward: ${q.xp} XP · ${q.points} pts</div>
      `;
      const btn = document.createElement('button');
      btn.className = 'quest-btn';
      if(completed){
        btn.textContent = 'Completed';
        btn.disabled = true;
      } else {
        btn.textContent = 'Pursue Mission';
        btn.addEventListener('click', () => this.completeHiddenQuest(q.id, item, btn));
      }
      item.appendChild(btn);
      container.appendChild(item);
    });
  }

  completeHiddenQuest(id, wrapper, btn){
    const hid = this.hiddenQuests.find(q => q.id === id);
    if(!hid || hid.completed) return;
    hid.completed = true;
    const xp = hid.xp;
    const points = hid.points;
    this.gainExp(xp);
    this.points += points;
    for(const k in hid.stats){
      if(this.stats[k] === undefined) this.stats[k] = 0;
      this.stats[k] += hid.stats[k];
    }
    if(hid.rewardTitleId){
      this.unlockTitle(hid.rewardTitleId);
    }
    if(hid.rewardSkillId){
      this.unlockSkill(hid.rewardSkillId);
    }
    if(hid.rareQuestBoost){
      this.adaptive.rarityBias = Math.min(0.5, (this.adaptive.rarityBias || 0) + hid.rareQuestBoost);
    }
    this.notify(`SPECIAL CONDITIONS MET — Hidden mission complete!`);
    this.systemLog('HIDDEN OBJECTIVE COMPLETED');
    this.addLog(`Hidden quest complete: ${hid.title}`);
    if(btn){ btn.textContent = 'Completed'; btn.disabled = true; }
    this.checkTitleUnlocks();
    this.checkSkillUnlocks();
    this.checkAchievementUnlocks();
    this.render();
    this.saveSystemData();
  }

  selectQuestByRarity(rarity){
    const filtered = questPool.filter(q => q.rarity === rarity);
    if(filtered.length === 0) return null;
    return filtered[Math.floor(Math.random() * filtered.length)];
  }

  regenerateDailyQuestsWithRarity(){
    const newQuests = [];
    let hasHidden = false;
    let hasBoss = false;

    // Check for hidden quest (1-5% chance)
    const hiddenChance = 0.03 + (this.isSkillUnlocked('fate_breaker') ? 0.05 : 0);
    if(Math.random() < hiddenChance){
      hasHidden = true;
      const hidden = hiddenQuestPool[Math.floor(Math.random() * hiddenQuestPool.length)];
      newQuests.push(this.adjustQuestForDifficulty({
        id: hidden.id + '_hidden',
        title: hidden.text,
        desc: hidden.text,
        xp: hidden.xp,
        stats: { [this.normalizeStatKey(hidden.stat)]: hidden.statGain },
        rarity: 'epic'
      }));
    }

    // Check for boss mission (1-2% chance)
    if(Math.random() < 0.015){
      hasBoss = true;
      const boss = bossQuestPool[Math.floor(Math.random() * bossQuestPool.length)];
      newQuests.push(this.adjustQuestForDifficulty({
        id: boss.id + '_boss',
        title: boss.text,
        desc: boss.text,
        xp: boss.xp,
        stats: { [this.normalizeStatKey(boss.stat)]: boss.statGain },
        rarity: 'epic'
      }));
    }

    // Fill remaining slots with weighted rarity quests (8 or 7 remaining)
    const targetSlots = 9 - newQuests.length;
    for(let i = 0; i < targetSlots; i++){
      const rarity = this.pickAdaptiveRarity();
      const quest = this.selectQuestByRarity(rarity);
      if(quest){
        const candidate = this.adjustQuestForDifficulty({
          id: quest.id + '_' + Date.now() + i,
          title: quest.text,
          desc: quest.text,
          xp: quest.xp,
          stats: { [this.normalizeStatKey(quest.stat)]: quest.statGain },
          rarity: rarity
        });
        newQuests.push(this.maybeUpgradeQuestRarity(candidate));
      }
    }

    this.dailyQuests = newQuests;

    if(hasHidden || hasBoss){
      if(hasHidden) this.addLog('✦ HIDDEN QUEST REVEALED! ✦');
      if(hasBoss) this.addLog('⚠ BOSS MISSION DETECTED ⚠');
    }
  }

  regenerateWeeklyQuests(){
    const newQuests = [];
    for(let i = 0; i < 3; i++){
      const rarity = this.pickAdaptiveRarity();
      const quest = this.selectQuestByRarityFrom(weeklyQuestPool, rarity);
      if(quest){
        newQuests.push(this.adjustQuestForDifficulty({
          id: quest.id,
          title: quest.text,
          desc: quest.text,
          xp: quest.xp,
          stats: { [this.normalizeStatKey(quest.stat)]: quest.statGain },
          points: quest.points,
          rarity: quest.rarity
        }));
      }
    }
    this.weeklyQuests = newQuests;
  }

  regenerateDailyQuests(){
    const shuffled = [...questPool].sort(() => Math.random() - 0.5);
    this.dailyQuests = shuffled.slice(0, 9).map(q => ({
      id: q.id,
      title: q.text,
      desc: q.text,
      xp: q.xp,
      stats: { [this.normalizeStatKey(q.stat)]: q.statGain },
      rarity: q.rarity
    }));
  }

  // Quests
  renderQuests(){
    const dailyEl = document.getElementById('dailyQuests');
    const weeklyEl = document.getElementById('weeklyQuests');
    const majorEl = document.getElementById('majorQuests');
    if(dailyEl) dailyEl.innerHTML = '';
    if(weeklyEl) weeklyEl.innerHTML = '';
    majorEl.innerHTML = '';

    this.dailyQuests.forEach(q=>{
      const item = this.createQuestElement(q, 'daily');
      if(dailyEl) dailyEl.appendChild(item);
    });

    this.weeklyQuests.forEach(q=>{
      const item = this.createQuestElement(q, 'weekly');
      if(weeklyEl) weeklyEl.appendChild(item);
    });

    this.majorQuests.forEach(q=>{
      const item = this.createQuestElement(q, 'major');
      majorEl.appendChild(item);
    });
  }

  createQuestElement(q, type){
    const wrapper = document.createElement('div');
    wrapper.className = 'quest';
    if(q.rarity) wrapper.classList.add(`rarity-${q.rarity}`);
    
    const meta = document.createElement('div');
    meta.className = 'meta';
    
    const stats = q.stats || {};
    const statKey = Object.keys(stats)[0];
    const categoryMap = { 'STR': 'Combat', 'AGI': 'Combat', 'INT': 'Mental', 'Discipline': 'Discipline', 'END': 'Endurance' };
    const category = categoryMap[statKey] || 'General';
    const difficultyMap = { 'common': 'Easy', 'uncommon': 'Medium', 'rare': 'Hard', 'epic': 'Legendary', 'legendary': 'Heroic', 'mythic': 'Mythic' };
    const difficulty = difficultyMap[q.rarity] || 'Easy';
    
    const rarityLabel = q.rarity ? `<span class="rarity-badge">${q.rarity.toUpperCase()}</span>` : '';
    const diffTag = `<span class="category-tag">${difficulty} · ${category}</span>`;
    meta.innerHTML = `<div style="font-weight:700">${q.title} ${rarityLabel}</div><div style="font-size:11px;color:var(--muted)">${diffTag}</div><div style="font-size:12px;color:var(--muted)">${q.desc}</div>`;
    const right = document.createElement('div');
    right.style.display='flex'; right.style.alignItems='center';
    const reward = document.createElement('div');
    reward.className = 'reward';
    let rewardText = `${q.xp} XP`;
    const statParts = [];
    for(const k in q.stats){ statParts.push(`${q.stats[k]} ${k}`); }
    if(statParts.length) rewardText += ` · ${statParts.join(', ')}`;
    reward.textContent = rewardText;

    const btn = document.createElement('button');
    if(type === 'daily') btn.textContent = 'Complete (Daily)';
    else if(type === 'weekly') btn.textContent = 'Complete (Weekly)';
    else btn.textContent = 'Complete (One-time)';
    btn.className = 'quest-btn';

    const completed = type === 'daily'
      ? this.isDailyCompletedToday(q.id)
      : type === 'weekly'
      ? this.isWeeklyCompleted(q.id)
      : this.isMajorCompleted(q.id);
    const unlocked = type !== 'major' || this.isMajorUnlocked(q);
    if(!unlocked && type === 'major'){
      wrapper.classList.add('locked');
      btn.textContent = 'Locked';
      btn.disabled = true;
      const hint = q.unlockHint || 'Complete earlier major quests to unlock this challenge.';
      const lockNote = document.createElement('div');
      lockNote.style.fontSize = '12px';
      lockNote.style.color = 'var(--muted)';
      lockNote.textContent = `Requirement: ${hint}`;
      meta.appendChild(lockNote);
    }
    if(completed){ wrapper.classList.add('completed'); btn.disabled = true; btn.textContent = 'Completed'; }

    btn.addEventListener('click', ()=>{
      this.completeQuest(q, type, wrapper, btn);
    });

    right.appendChild(reward);
    right.appendChild(btn);
    wrapper.appendChild(meta);
    wrapper.appendChild(right);
    return wrapper;
  }

  isDailyCompletedToday(id){
    const v = localStorage.getItem(`daily_${id}`);
    if(!v) return false;
    const today = new Date().toISOString().slice(0,10);
    return v === today;
  }

  setDailyCompleted(id){
    const today = new Date().toISOString().slice(0,10);
    localStorage.setItem(`daily_${id}`, today);
  }

  cleanupDailyStorage(){
    const today = new Date().toISOString().slice(0,10);
    for(const key in localStorage){
      if(key.startsWith('daily_')){
        if(localStorage.getItem(key) !== today){
          localStorage.removeItem(key);
        }
      }
    }
  }

  isMajorCompleted(id){
    return localStorage.getItem(`major_${id}`) === '1';
  }

  setMajorCompleted(id){
    localStorage.setItem(`major_${id}`, '1');
  }

  isMajorUnlocked(q){
    if(!q || typeof q.unlockCondition !== 'function') return true;
    return q.unlockCondition(this);
  }

  completeQuest(q, type, wrapper, btn){
    if(type==='daily'){
      if(this.isDailyCompletedToday(q.id)) return;
      this.setDailyCompleted(q.id);
      this.updateStreak();
    } else if(type === 'weekly'){
      if(this.isWeeklyCompleted(q.id)) return;
      this.setWeeklyCompleted(q.id);
      this.updateStreak();
    } else {
      if(this.isMajorCompleted(q.id)) return;
      this.setMajorCompleted(q.id);
    }

    // apply rewards
    const modifiers = this.getSkillRewardModifiers(q, type);
    const finalXp = Math.max(1, Math.round(q.xp * (1 + modifiers.xpMult)));
    const basePoints = q.points ?? Math.floor(q.xp / 2);
    const finalPoints = Math.max(0, Math.round(basePoints * (1 + modifiers.pointsMult)));
    this.gainExp(finalXp);
    this.points += finalPoints;
    for(const k in q.stats){
      if(this.stats[k] === undefined) this.stats[k] = 0;
      const statRatio = modifiers.statMult && (modifiers.statMult.all || modifiers.statMult[k] || 0);
      this.stats[k] += Math.max(1, Math.round(q.stats[k] * (1 + statRatio)));
    }
    if(this.isSkillUnlocked('momentum')){
      this.skillState.momentumStack = 1;
    }
    const bossMajor = type === 'major' || q.id.includes('_boss') ? 1 : 0;
    this.updateAdaptivePerformance({ completed: 1, bossMajor, offered: 0 });
    this.checkTitleUnlocks();
    this.checkSkillUnlocks();
    this.checkHiddenQuestUnlocks();
    const statKey = this.normalizeStatKey((q.stat || Object.keys(q.stats || {})[0] || 'STR'));
    if(this.skillState.questTypeUsage && this.skillState.questTypeUsage[statKey] !== undefined){
      this.skillState.questTypeUsage[statKey] += 1;
    }
    this.checkSkillEvolutions();
    this.addLog(`Quest completed: ${q.title} (+${finalXp} XP, +${finalPoints} points)`);
    this.systemLog(`MISSION EXECUTED — Attribute growth detected`);
    this.notify(`Mission executed: ${q.title}`);
    wrapper.classList.add('completed');
    btn.disabled = true; btn.textContent = 'Completed';
    this.render();
    this.saveSystemData();
  }
}

// Refresh button handler
System.prototype.setupRefreshButton = function(){
  const btn = document.getElementById('refreshQuestsBtn');
  const statusEl = document.getElementById('refreshStatus');
  if(!btn) return;
  btn.addEventListener('click', () => {
    this.refreshQuests();
    this.updateRefreshStatus();
  });
  this.updateRefreshStatus();
}

System.prototype.updateRefreshStatus = function(){
  const statusEl = document.getElementById('refreshStatus');
  if(!statusEl) return;
  if(this.canFreeRefresh()){
    statusEl.textContent = '(Free refresh available this week)';
  } else {
    statusEl.textContent = `(Cost: 15 points, you have: ${this.points})`;
  }
}

// Tab handling
System.prototype.setupTabs = function(){
  const buttons = Array.from(document.querySelectorAll('.tab-btn'));
  const tabNames = ['dashboard','daily','weekly','major','chains','skills','titles','achievements','hidden','feedback'];

  if(!buttons || buttons.length === 0) return;

  function hideAll(){
    tabNames.forEach(name => {
      const section = document.getElementById(`tab-${name}`);
      if(section){
        section.classList.remove('active');
        section.classList.add('hidden');
      }
    });
    buttons.forEach(b => b.classList.remove('active'));
  }

  function show(name){
    hideAll();
    const section = document.getElementById(`tab-${name}`);
    if(section){
      section.classList.remove('hidden');
      section.classList.add('active');
    }
    const btn = buttons.find(b => b.dataset.tab === name);
    if(btn) btn.classList.add('active');
  }

  buttons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const name = btn.dataset.tab;
      if(!name) return;
      show(name);
    });
  });

  show('dashboard');
 }

// Feedback analyzer (coach-style inference)
System.prototype.setupFeedback = function(){
  const btn = document.getElementById('analyzeBtn');
  const ta = document.getElementById('feedbackText');
  const out = document.getElementById('feedbackResult');
  btn.addEventListener('click', ()=>{
    const text = ta.value || '';
    const lower = text.toLowerCase();

    const flags = {
      run: /\brun\b|\bran\b/.test(lower),
      workout: /\bwork(out)?\b|\bpushups?\b|\btraining\b/.test(lower),
      study: /\bstudy\b|\bstudied\b|\blearn\b|\blecture\b|\bnotes\b/.test(lower),
      read: /\bread\b|\breading\b|\bbook\b/.test(lower),
      stretch: /\bstretch\b|\bflexibility\b|\bwarm[- ]?up\b/.test(lower),
      chess: /\bchess\b/.test(lower),
      clean: /\bclean\b|\broom\b|\btidy\b|\borganize\b/.test(lower),
      hydrate: /\bwater\b|\bhydrat\b|\bdrink\b/.test(lower),
      tired: /\btired\b|\bfatigue\b|\bexhaust\b/.test(lower),
      busy: /\bbusy\b|\bpacked\b|\bchaotic\b/.test(lower),
      skipped: /\bskip(ped)?\b|\bmissed\b|\bdid not\b|\bdidn't\b|\bcouldn't\b|\bcouldnt\b/.test(lower)
    };

    const positives = [];
    if(flags.run) positives.push('Maintained cardiovascular momentum with a running effort.');
    if(flags.workout) positives.push('Built physical strength through a dedicated training session.');
    if(flags.study) positives.push('Invested in mental growth with focused learning.');
    if(flags.read) positives.push('Entered a knowledge-building habit through reading.');
    if(flags.stretch) positives.push('Prioritized recovery and mobility with stretching.');
    if(flags.chess) positives.push('Improved cognitive discipline with a strategic challenge.');
    if(flags.clean) positives.push('Created a cleaner environment, which supports discipline and focus.');
    if(flags.hydrate) positives.push('Supported your performance with adequate hydration awareness.');
    if(positives.length === 0) positives.push('You stayed in a reflective mindset, which is the first step toward structured progress.');

    const improvements = [];
    if(!flags.hydrate) improvements.push('Hydration was not a clear part of the day, so recovery and focus could weaken.');
    if(!flags.stretch && !flags.workout && !flags.run) improvements.push('Movement was limited; adding even light physical activity will keep energy and resilience higher.');
    if(!flags.study && !flags.read && !flags.chess) improvements.push('The day could use a stronger mental training component to balance physical effort.');
    if(flags.tired || flags.busy || flags.skipped) improvements.push('The routine appears to have been reactive rather than planned, which makes consistency harder to sustain.');
    if(flags.clean && !flags.workout && !flags.study && !flags.read) improvements.push('You addressed maintenance, but the day would be more productive with a direct growth action added.');
    if(improvements.length === 0) improvements.push('The day was solid, but there is still room to sharpen the habits into a more consistent routine.');

    const suggestions = [];
    if(!flags.hydrate) suggestions.push('Set a simple water goal for tomorrow: one glass every two waking hours to support energy, recovery, and focus.');
    if(!flags.stretch) suggestions.push('Include a 10–15 minute stretch session in the morning or evening to preserve endurance and reduce stiffness.');
    if(!flags.workout && !flags.run) suggestions.push('Add a short strength or cardio block, even 15 minutes, to keep physical growth active rather than passive.');
    if(!flags.study && !flags.read && !flags.chess) suggestions.push('Schedule a focused learning block tomorrow, such as reading or problem-solving, so your mental discipline grows alongside your body.');
    if(flags.tired || flags.busy) suggestions.push('Plan one recovery boundary: finish work early, hydrate, or rest well so you preserve energy for the next session.');
    while(suggestions.length < 3) suggestions.push('Choose one measurable action for tomorrow and follow through with a specific time slot to build habit momentum.');

    out.innerHTML = `
      <div><strong>1. POSITIVE ACTIONS</strong><ul>${positives.map(p => `<li>${p}</li>`).join('')}</ul></div>
      <div><strong>2. AREAS TO IMPROVE</strong><ul>${improvements.map(i => `<li>${i}</li>`).join('')}</ul></div>
      <div><strong>3. SUGGESTIONS FOR TOMORROW</strong><ul>${suggestions.slice(0,3).map(s => `<li>${s}</li>`).join('')}</ul></div>
    `;
  });
}

const sys = new System();
function getDifficultyMultiplier() {
  if (performance.total === 0) return 1;

  let ratio = performance.completed / performance.total;

  if (ratio > 0.8) return 1.3;
  if (ratio > 0.5) return 1.1;
  if (ratio > 0.3) return 0.9;
  return 0.8;
}

function getToday() {
  return new Date().toDateString();
}