/* sudoku-gen 1.0.3 — MIT © Pete Williams — https://github.com/petewritescode/sudoku-gen
   حُزم كما هو (CommonJS) داخل غلاف صغير. الكود الأصلى ما اتغيّرش. الرخصة فى LICENSE-ORIGINAL-MIT.md */
(function(){
var __defs={},__cache={};
__defs["constants/base-layout.constant"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BASE_LAYOUT = void 0;
exports.BASE_LAYOUT = [
    [0, 1, 2, 3, 4, 5, 6, 7, 8],
    [9, 10, 11, 12, 13, 14, 15, 16, 17],
    [18, 19, 20, 21, 22, 23, 24, 25, 26],
    [27, 28, 29, 30, 31, 32, 33, 34, 35],
    [36, 37, 38, 39, 40, 41, 42, 43, 44],
    [45, 46, 47, 48, 49, 50, 51, 52, 53],
    [54, 55, 56, 57, 58, 59, 60, 61, 62],
    [63, 64, 65, 66, 67, 68, 69, 70, 71],
    [72, 73, 74, 75, 76, 77, 78, 79, 80],
];

};
__defs["constants/difficulty-levels.constant"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DIFFICULTY_LEVELS = void 0;
const DIFFICULTY_RECORD = {
    easy: undefined,
    medium: undefined,
    hard: undefined,
    expert: undefined,
};
exports.DIFFICULTY_LEVELS = Object.keys(DIFFICULTY_RECORD);

};
__defs["constants/grid-size.constant"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GRID_SIZE = void 0;
exports.GRID_SIZE = 9;

};
__defs["constants/line-container.constant"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LINE_CONTAINER = void 0;
const grid_size_constant_1 = require("./grid-size.constant");
exports.LINE_CONTAINER = Array.from({ length: grid_size_constant_1.GRID_SIZE }).fill([]);

};
__defs["constants/seeds.constant"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SEEDS = void 0;
// TODO Generate new seeds using https://github.com/robatron/sudoku.js/tree/master
// Run `node index.js` in root folder.
// Map my difficulties to number of squares:
// - easy: 62 squares
// - medium: 47 squares
// - hard: 32 squares
// - expert: 17 squares
// Update README and close GitHub issue
exports.SEEDS = [
    {
        puzzle: 'g--d--caf---g----ii-f--hg-bb-iaedhgc--afcg--d-g-b-----f-d--abc---b------c--h-bfia',
        solution: 'gbhdiecafacegbfdhiidfcahgebbfiaedhgcehafcgibddgcbhiafefidegabchhabifcedgceghdbfia',
        difficulty: 'easy',
    },
    {
        puzzle: 'bf-hiac-g-gi------a-hf-g---g-a-fi--ddef---i-b--b-a-g-ff---gbh--hac---------e-cfd-',
        solution: 'bfdhiacegegicbdafhachfegdbighabfiecddefgchiabcibdaeghffdeagbhichacidfbgeibgehcfda',
        difficulty: 'easy',
    },
    {
        puzzle: 'hgad-e--b-cbf-ge---df-aih-----i-------d-ecai-g---fa----igadf----fe-i-----h-eg-fd-',
        solution: 'hgadceifbicbfhgeadedfbaihcgcahibdgeffbdgecaihgeihfadbcbigadfchedfecihbgaahcegbfdi',
        difficulty: 'easy',
    },
    {
        puzzle: '-fbe-c----e-----a---g-ihb--gb-fhdc-eid-g-eahbch-----f-----ef-ga-g----e-i--hi-----',
        solution: 'afbegcidhheidfbgacdcgaihbefgbafhdcieidfgceahbchebaidfgbidcefhgafgchdaebieahibgfcd',
        difficulty: 'easy',
    },
    {
        puzzle: 'c--d-fgeb---g--i-hg-ih--da-a-g-b-cde-edc--a--b--------i-e-cd-ha-fb-h-e-ch--e-----',
        solution: 'cahdifgebedfgabichgbihecdafahgfbicdefedcghabibicadehfgigebcdfhadfbihaegchcaefgbid',
        difficulty: 'easy',
    },
    {
        puzzle: 'bi---ec--eg--h-fbdf--------i-hba-dfe----ehbig--bf-d-h--f-e-a-c-----g-e--cde--f--a',
        solution: 'bidgfecahegcahifbdfhadcbgeiichbagdfedafcehbiggebfidahchfgedaicbabihgcedfcdeibfhga',
        difficulty: 'easy',
    },
    {
        puzzle: '-----ef-ha--bf--ecfe-gc---a----gbch--a--df-b--bi----f-h-af-gidbdf----g--i--c--ha-',
        solution: 'bicdaefghahgbfidecfedgchbiaedfagbchicahidfebggbiehcafdhcafegidbdfbhiagceigecbdhaf',
        difficulty: 'easy',
    },
    {
        puzzle: '--fg--hec-ebc-------h-dfgabb--h-a-fg-g-df-i--f-a---b--hf----ad---if----hc-ea---bi',
        solution: 'dafgbihecgebcahdifichedfgabbidhcaefgegcdfbihafhaigebcdhfgbicadeabifedcghcdeahgfbi',
        difficulty: 'easy',
    },
    {
        puzzle: '-----b-f-e-aih----bi----a----e---i---g-bf--a-----cihg-ic-fdhg-a--h---f-cgef-iad-b',
        solution: 'dhcgabefiefaihcbdgbigdefachcaehgdibfhgibfecadfbdacihgeicbfdhgeaadhebgficgefciadhb',
        difficulty: 'easy',
    },
    {
        puzzle: 'e--f-b-------eid-f--h----b-ge-c-fadhab-ihgfe-hc--d----d-g---cf---eg--h-bf---i----',
        solution: 'edcfgbihabgaheidcfifhdcaebggeicbfadhabdihgfechcfadebgidigbahcfecaegfdhibfhbeicgad',
        difficulty: 'easy',
    },
    {
        puzzle: 'g-hedcf---i-f--a--e--a-----c--i-deh-i-------g--g--e---a----f--c-cf-e-gi-b-------e',
        solution: 'gahedcfbidicfbgaehefbaihcgdcbaigdehfihebfadcgfdghceiabaeighfbdchcfdebgiabgdcaihfe',
        difficulty: 'medium',
    },
    {
        puzzle: '-di--ac---b-cid-h---h--b-d-----f----h-d----fca---c-i--d----i-e-bh---cd-g-g---fac-',
        solution: 'fdighacbeebgcidfhacahfebgdigecifhbadhidabgefcafbdceighdcabgihefbhfeacdigigehdfacb',
        difficulty: 'medium',
    },
    {
        puzzle: '--ac-i------ah-d---e----i---a-e-bc----g--f--ad---gae--ig-fa------hd-e-g-c-d-b----',
        solution: 'hdaceigfbbifahgdcegecbfdiahfaiedbchgehgicfbdadcbhgaeifigefachbdabhdiefgccfdgbhaei',
        difficulty: 'medium',
    },
    {
        puzzle: 'fg----i---h--f-e--e-bd--afh-f--hg--ic------b----f-c-----c-------eiac-gdf-b-----e-',
        solution: 'fgaebhicdihdcfaegbecbdgiafhdfebhgcaicahidefbgbigfacdhegdchefbiaheiacbgdfabfgidhec',
        difficulty: 'medium',
    },
    {
        puzzle: '--d-g-fi---e-ci-d-a----eg-----i---f---bg--ec-e--d--haig----f----ha--------ch-g-e-',
        solution: 'cbdaghfiehgefciadbaifbdeghcdahiecbfgifbghaecdecgdfbhaigeicafdbhbhaeidcgffdchbgiea',
        difficulty: 'medium',
    },
    {
        puzzle: '----d-a---a-ie---di------h-d-e--cg-b-b-e--i----c-i--dh--h-gf--c------b-g--i-ce-a-',
        solution: 'ehfcdgabicabiehfgdigdfbachediehacgfbhbgefdicaafcgibedhbehagfdicfcadhibeggdibcehaf',
        difficulty: 'medium',
    },
    {
        puzzle: '---cfa-ibf---i-------g---f--i--h-cd-gdf--------cd--fb-------bc--gb---dhi---he--g-',
        solution: 'dhecfagibfbgeidhaccaigbhefdbiafhecdggdfbaciehhecdgifbaafhidgbceegbacfdhiicdhebagf',
        difficulty: 'medium',
    },
    {
        puzzle: 'a------g-b--di-a-f--e--ahi----a------bae--------ichbaei---de------c-igd-d-h----ci',
        solution: 'aidhefcgbbhgdicaeffcebgahidheiabgdfccbaefdihggdfichbaeiacgdefbhefbchigdadghfabeci',
        difficulty: 'medium',
    },
    {
        puzzle: '----g-------ci--bg-i-de-af-------beh-----fgdi---eb-f----ah--ig---hg-d---cd--a----',
        solution: 'hacfgbdieefdciahbggibdehafcagfidcbehbceahfgdidhiebgfcafbahceigdiehgfdcabcdgbaiehf',
        difficulty: 'medium',
    },
    {
        puzzle: 'gfbc---dh-a-------d--a--fi--daifc--ech------f-------c-f---e--b---d-----i--igh-d--',
        solution: 'gfbcieadhiahbdfcegdceaghfibbdaifcghechgebdiafeifhagbcdfgcdeihbahbdfcaegiaeighbdfc',
        difficulty: 'medium',
    },
    {
        puzzle: '-e-fh--a-g----ed---a--b-f---ih----dc--------a----g----b---i---dhc-gf-----g------e',
        solution: 'debfhciagghfiaedcbcaidbgfehaihbefgdcfbgcdiehaedchgabifbfaeihcgdhcegfdabiigdacbhfe',
        difficulty: 'hard',
    },
    {
        puzzle: '----i-b---fc--a-h-eb----i-fcieg--ad---hd-e----d--a----f---b-e-i-------b--h--e----',
        solution: 'hageifbcdifcbdagheebdchgiafciegfbadhaghdcefibbdfiahcegfcahbdegideifgchbaghbaeidfc',
        difficulty: 'hard',
    },
    {
        puzzle: '-------hg-----h-d-a-g---ei--ce--dg--dbf---------bfid--hg---f----d--h---c--a-eg---',
        solution: 'bedfiachgficeghbdaahgdbceificehadgfbdbfgceiahgahbfidcehgbcdfaeiediahbfgccfaieghbd',
        difficulty: 'hard',
    },
    {
        puzzle: 'h---f------------i--e---a-h-dhe---a---fh-b----i--c---gf-ga-di--a-i---d-bce------a',
        solution: 'hgcifabdedabgehfciifebdcaghbdheigcafgcfhabeideiadcfhbgfbgahdiecahicgedfbcedfbigha',
        difficulty: 'hard',
    },
    {
        puzzle: 'f----dha----b------a------dic---h------c--egb-----------a-----ed--f-ec-g-fg------',
        solution: 'febigdhachdcbfageigaiehcbfdicegbhadfahfcdiegbbgdaefichcbadigfhedihfaecbgefghcbdia',
        difficulty: 'hard',
    },
    {
        puzzle: 'c-a---i---b--c--ede----g--c-e---dga--c---b--i--gf-----b-----ei------a-cg--ie----a',
        solution: 'cfahdeigbgbhacifedeidbfgahchebcidgafacfgebhdiidgfahcbebacdgfeihfheibadcgdgiehcbfa',
        difficulty: 'hard',
    },
    {
        puzzle: '--a-i---cc-g-------h--e--a--a---ib---d--f--h-----------i---d-f------g-c-dg---b--h',
        solution: 'beagifhdccfghdaibeihdbecfaghafcgibedgdbafechiecidbhagfaihecdgfbfbeihgdcadgcfabeih',
        difficulty: 'hard',
    },
    {
        puzzle: 'i--f--ec------a-fbg-b-i---h-d---ihg-----b---fe---a------d-----i---ie-b-------g---',
        solution: 'iahfdbecgdcehgaifbgfbeicdahbdacfihgechgdbeaifeifgahcbdhbdacfgeifgciedbhaaeibhgfdc',
        difficulty: 'hard',
    },
    {
        puzzle: '--e---c------i--g-------d-hbaf--------cfhe--ie------f-h-d-c-----f-h----c---i-ga--',
        solution: 'fdegbhciaacheidfgbibgcfadehbafdgihcedgcfhebaiehibacgfdhidacfebggfahebidccebidgahf',
        difficulty: 'hard',
    },
    {
        puzzle: '--f-d-i---g--b-a-d--c-a-----c-i---e---eh--g---------ac---------b---i-e----gf--d--',
        solution: 'abfcdhigehgiebfacddecgaibhfgcdifahebfaehcbgdiihbdegfacefabgdcihbdhaicefgcigfhedba',
        difficulty: 'hard',
    },
    {
        puzzle: '-ica------------bh----g--f--g---a---i-e----c-a---f------d--bg------c---e-fg----id',
        solution: 'ficabhdeggeaidfcbhdhbegcifabgfceahdiidebhgacfachdfiegbeadfibghchbigcdfaecfghaebid',
        difficulty: 'expert',
    },
    {
        puzzle: '-h-i------i---------f--bh--b---a--ed-ca------i--f---h--------c----he--f-ab--df---',
        solution: 'ehbicdgafdigafhcbecafegbhdibghcaifedfcadheigbiedfbgahchfebiadcggdihecbfaabcgdfeih',
        difficulty: 'expert',
    },
    {
        puzzle: '-h--c-f-ice-------b--ia--------g-h------e---ff--h---i----b---eh----------ga--f--c',
        solution: 'ahgdcefbiceigfbahdbfdiahcgediefgchabgbhaeidcffachbdeigicfbdagehedbchgifahgaeifbdc',
        difficulty: 'expert',
    },
    {
        puzzle: 'a----db---g-c----f--e-f--i---------i----h-f-d--g---ch---b--e-c-ca------h-d-------',
        solution: 'afchidbegigdcebhafhbegfadicfehdgcabibcaehifgddigbafcheghbfdeicacafibgedhediachgfb',
        difficulty: 'expert',
    },
    {
        puzzle: '------c--g-b--a---------g-h---e----gb--id-----i-f---eb----i---c-he-f-d--a------h-',
        solution: 'edhbgicfagfbchaeidicadefgbhhafebcidgbegidhacfdicfaghebfgdhiebaccheafbdgiabigcdfhe',
        difficulty: 'expert',
    },
    {
        puzzle: '---bf-i-------hc-aa----------g------h--c-e----i----bh----f---g--f-----e---hig-a--',
        solution: 'chebfaidgfgdeihcbaabidcgefhbeghdifachafcbegiddicgafbheicafedhgbgfbahcdeiedhigbacf',
        difficulty: 'expert',
    },
    {
        puzzle: '--c-----d---g-i--h-i----b--ace------d--bh----b--f---------e---------bea--d--a--c-',
        solution: 'gecabhifdfbagdicehhidefcbgaaceigdhbfdgfbheaicbhifcagdeiagcefdhbcfhdibeagedbhagfci',
        difficulty: 'expert',
    },
    {
        puzzle: '-----d-h--h-----a-gb------i-----a--g----eh-c--i--d-----ge---a--d----f-----ab--i--',
        solution: 'iacefdghbehdgibcafgbfhacedicehfbadigfdgiehbcaaibcdgfehbgedhiafcdciagfhbehfabceigd',
        difficulty: 'expert',
    },
    {
        puzzle: '-bi-------c----e---------af---eba-----a-i-g------c--i----h-e--d-e------gc-b--f---',
        solution: 'fbiaegdhcachdfbegiedgchibafgicebafdhbhafidgcedfegchaibiafhgecbdhedbacifgcgbidfhea',
        difficulty: 'expert',
    },
    {
        puzzle: '---i--h-bc----b----g----a----gd-----e--h-f------b---ac-c------ha-----id--i--gd---',
        solution: 'deficahgbchagfbdeibgiedhacffagdicbheebchafgididhbegfacgcdabiefhafbcheidghiefgdcba',
        difficulty: 'expert',
    },
];

};
__defs["index"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSudoku = void 0;
var get_sudoku_util_1 = require("./utils/get-sudoku.util");
Object.defineProperty(exports, "getSudoku", { enumerable: true, get: function () { return get_sudoku_util_1.getSudoku; } });

};
__defs["types/board.type"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

};
__defs["types/difficulty.type"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

};
__defs["types/layout.type"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

};
__defs["types/sudoku.type"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

};
__defs["types/token-map.type"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

};
__defs["types/token.type"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

};
__defs["utils/get-sudoku.util"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSudoku = void 0;
const base_layout_constant_1 = require("../constants/base-layout.constant");
const difficulty_levels_constant_1 = require("../constants/difficulty-levels.constant");
const get_layout_util_1 = require("./layout/get-layout.util");
const get_seed_util_1 = require("./seed/get-seed.util");
const get_sequence_util_1 = require("./helper/get-sequence.util");
const get_token_map_util_1 = require("./token/get-token-map.util");
const seeds_constant_1 = require("../constants/seeds.constant");
const validate_difficulty_util_1 = require("./validate/validate-difficulty.util");
const getSudoku = (difficulty) => {
    if (difficulty && !(0, validate_difficulty_util_1.validateDifficulty)(difficulty)) {
        throw new Error(`Invalid difficulty, expected one of: ${difficulty_levels_constant_1.DIFFICULTY_LEVELS.join(', ')}`);
    }
    const seed = (0, get_seed_util_1.getSeed)(seeds_constant_1.SEEDS, difficulty);
    const layout = (0, get_layout_util_1.getLayout)(base_layout_constant_1.BASE_LAYOUT);
    const tokenMap = (0, get_token_map_util_1.getTokenMap)();
    const puzzle = (0, get_sequence_util_1.getSequence)(layout, seed.puzzle, tokenMap);
    const solution = (0, get_sequence_util_1.getSequence)(layout, seed.solution, tokenMap);
    return {
        puzzle,
        solution,
        difficulty: seed.difficulty,
    };
};
exports.getSudoku = getSudoku;

};
__defs["utils/helper/board-to-sequence.util"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.boardToSequence = void 0;
const boardToSequence = (board) => board.map((row) => row.join('')).join('');
exports.boardToSequence = boardToSequence;

};
__defs["utils/helper/get-random-item.util"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRandomItem = void 0;
const getRandomItem = (items) => items[Math.floor(Math.random() * items.length)];
exports.getRandomItem = getRandomItem;

};
__defs["utils/helper/get-sequence.util"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSequence = void 0;
const board_to_sequence_util_1 = require("./board-to-sequence.util");
const populate_layout_util_1 = require("../layout/populate-layout.util");
const replace_tokens_util_1 = require("./replace-tokens.util");
const getSequence = (layout, seedSequence, tokenMap) => (0, board_to_sequence_util_1.boardToSequence)((0, populate_layout_util_1.populateLayout)(layout, (0, replace_tokens_util_1.replaceTokens)(seedSequence, tokenMap)));
exports.getSequence = getSequence;

};
__defs["utils/helper/replace-tokens.util"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.replaceTokens = void 0;
const replaceTokens = (sequence, tokenMap) => sequence
    .split('')
    .map((token) => tokenMap[token] || token)
    .join('');
exports.replaceTokens = replaceTokens;

};
__defs["utils/helper/sequence-to-board.util"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sequenceToBoard = void 0;
const grid_size_constant_1 = require("../../constants/grid-size.constant");
const line_container_constant_1 = require("../../constants/line-container.constant");
const sequenceToBoard = (sequence) => sequence.split('').reduce((acc, token, tokenIndex) => {
    const tokenRowIndex = Math.floor(tokenIndex / grid_size_constant_1.GRID_SIZE);
    return acc.map((row, rowIndex) => (rowIndex === tokenRowIndex ? [...row, token] : row));
}, line_container_constant_1.LINE_CONTAINER);
exports.sequenceToBoard = sequenceToBoard;

};
__defs["utils/helper/shuffle-array.util"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.shuffleArray = void 0;
// Fisher-Yates (Knuth) shuffle
const shuffleArray = (items) => {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
};
exports.shuffleArray = shuffleArray;

};
__defs["utils/layout/get-layout-bands.util"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getLayoutBands = void 0;
const getLayoutBands = (layout) => [
    [layout[0], layout[1], layout[2]],
    [layout[3], layout[4], layout[5]],
    [layout[6], layout[7], layout[8]],
];
exports.getLayoutBands = getLayoutBands;

};
__defs["utils/layout/get-layout.util"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getLayout = void 0;
const rotate_layout_util_1 = require("./rotate-layout.util");
const shuffle_layout_util_1 = require("./shuffle-layout.util");
const getLayout = (baseLayout) => (0, shuffle_layout_util_1.shuffleLayout)((0, rotate_layout_util_1.rotateLayout)(baseLayout));
exports.getLayout = getLayout;

};
__defs["utils/layout/populate-layout.util"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.populateLayout = void 0;
const populateLayout = (layout, sequence) => layout.map((row) => row.map((cell) => sequence[cell]));
exports.populateLayout = populateLayout;

};
__defs["utils/layout/rotate-layout-0.util"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rotateLayout0 = void 0;
const rotateLayout0 = (layout) => layout;
exports.rotateLayout0 = rotateLayout0;

};
__defs["utils/layout/rotate-layout-180.util"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rotateLayout180 = void 0;
const rotateLayout180 = (layout) => layout.map((row) => [...row].reverse()).reverse();
exports.rotateLayout180 = rotateLayout180;

};
__defs["utils/layout/rotate-layout-270.util"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rotateLayout270 = void 0;
const rotateLayout270 = (layout) => layout[0].map((_row, index) => layout.map((row) => [...row].reverse()[index]));
exports.rotateLayout270 = rotateLayout270;

};
__defs["utils/layout/rotate-layout-90.util"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rotateLayout90 = void 0;
const rotateLayout90 = (layout) => layout[0].map((_row, index) => layout.map((row) => row[index]).reverse());
exports.rotateLayout90 = rotateLayout90;

};
__defs["utils/layout/rotate-layout.util"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rotateLayout = void 0;
const get_random_item_util_1 = require("../helper/get-random-item.util");
const rotate_layout_0_util_1 = require("./rotate-layout-0.util");
const rotate_layout_180_util_1 = require("./rotate-layout-180.util");
const rotate_layout_270_util_1 = require("./rotate-layout-270.util");
const rotate_layout_90_util_1 = require("./rotate-layout-90.util");
const rotateLayout = (layout) => (0, get_random_item_util_1.getRandomItem)([rotate_layout_0_util_1.rotateLayout0, rotate_layout_90_util_1.rotateLayout90, rotate_layout_180_util_1.rotateLayout180, rotate_layout_270_util_1.rotateLayout270])(layout);
exports.rotateLayout = rotateLayout;

};
__defs["utils/layout/shuffle-layout-bands.util"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.shuffleLayoutBands = void 0;
const get_layout_bands_util_1 = require("./get-layout-bands.util");
const shuffle_array_util_1 = require("../helper/shuffle-array.util");
const shuffleLayoutBands = (layout) => (0, shuffle_array_util_1.shuffleArray)((0, get_layout_bands_util_1.getLayoutBands)(layout)).flat();
exports.shuffleLayoutBands = shuffleLayoutBands;

};
__defs["utils/layout/shuffle-layout-columns.util"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.shuffleLayoutColumns = void 0;
const rotate_layout_270_util_1 = require("./rotate-layout-270.util");
const rotate_layout_90_util_1 = require("./rotate-layout-90.util");
const shuffle_layout_rows_util_1 = require("./shuffle-layout-rows.util");
const shuffleLayoutColumns = (layout) => (0, rotate_layout_270_util_1.rotateLayout270)((0, shuffle_layout_rows_util_1.shuffleLayoutRows)((0, rotate_layout_90_util_1.rotateLayout90)(layout)));
exports.shuffleLayoutColumns = shuffleLayoutColumns;

};
__defs["utils/layout/shuffle-layout-rows.util"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.shuffleLayoutRows = void 0;
const get_layout_bands_util_1 = require("./get-layout-bands.util");
const shuffle_array_util_1 = require("../helper/shuffle-array.util");
const shuffleLayoutRows = (layout) => (0, get_layout_bands_util_1.getLayoutBands)(layout)
    .map((rows) => (0, shuffle_array_util_1.shuffleArray)(rows))
    .flat();
exports.shuffleLayoutRows = shuffleLayoutRows;

};
__defs["utils/layout/shuffle-layout-stacks.util"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.shuffleLayoutStacks = void 0;
const rotate_layout_270_util_1 = require("./rotate-layout-270.util");
const rotate_layout_90_util_1 = require("./rotate-layout-90.util");
const shuffle_layout_bands_util_1 = require("./shuffle-layout-bands.util");
const shuffleLayoutStacks = (layout) => (0, rotate_layout_270_util_1.rotateLayout270)((0, shuffle_layout_bands_util_1.shuffleLayoutBands)((0, rotate_layout_90_util_1.rotateLayout90)(layout)));
exports.shuffleLayoutStacks = shuffleLayoutStacks;

};
__defs["utils/layout/shuffle-layout.util"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.shuffleLayout = void 0;
const shuffle_layout_bands_util_1 = require("./shuffle-layout-bands.util");
const shuffle_layout_columns_util_1 = require("./shuffle-layout-columns.util");
const shuffle_layout_rows_util_1 = require("./shuffle-layout-rows.util");
const shuffle_layout_stacks_util_1 = require("./shuffle-layout-stacks.util");
const shuffleLayout = (layout) => (0, shuffle_layout_columns_util_1.shuffleLayoutColumns)((0, shuffle_layout_rows_util_1.shuffleLayoutRows)((0, shuffle_layout_stacks_util_1.shuffleLayoutStacks)((0, shuffle_layout_bands_util_1.shuffleLayoutBands)(layout))));
exports.shuffleLayout = shuffleLayout;

};
__defs["utils/seed/get-seed.util"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSeed = void 0;
const get_random_item_util_1 = require("../helper/get-random-item.util");
const get_seeds_by_difficulty_util_1 = require("./get-seeds-by-difficulty.util");
const getSeed = (seeds, difficulty) => (0, get_random_item_util_1.getRandomItem)((0, get_seeds_by_difficulty_util_1.getSeedsByDifficulty)(seeds, difficulty));
exports.getSeed = getSeed;

};
__defs["utils/seed/get-seeds-by-difficulty.util"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSeedsByDifficulty = void 0;
const getSeedsByDifficulty = (seeds, difficulty) => seeds.filter((seed) => !difficulty || seed.difficulty === difficulty);
exports.getSeedsByDifficulty = getSeedsByDifficulty;

};
__defs["utils/token/get-token-map.util"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTokenMap = void 0;
const shuffle_array_util_1 = require("../helper/shuffle-array.util");
const getTokenMap = () => (0, shuffle_array_util_1.shuffleArray)('abcdefghi'.split('')).reduce((acc, token, index) => ({
    ...acc,
    [token]: String(index + 1),
}), {});
exports.getTokenMap = getTokenMap;

};
__defs["utils/validate/validate-difficulty.util"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateDifficulty = void 0;
const difficulty_levels_constant_1 = require("../../constants/difficulty-levels.constant");
// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
const validateDifficulty = (difficulty) => difficulty_levels_constant_1.DIFFICULTY_LEVELS.includes(difficulty);
exports.validateDifficulty = validateDifficulty;

};

function __resolve(from, req){
  if(req.charAt(0)!=='.') throw new Error('external require: '+req);
  var base=from.split('/'); base.pop();
  var parts=req.split('/');
  for(var i=0;i<parts.length;i++){
    var p=parts[i];
    if(p==='.'||p==='') continue;
    if(p==='..') base.pop(); else base.push(p);
  }
  return base.join('/').replace(/\.js$/,'');
}
function __require(from){
  return function(req){
    var key=__resolve(from,req);
    if(__cache[key]) return __cache[key].exports;
    var def=__defs[key];
    if(!def) throw new Error('module not found: '+key+' (from '+from+')');
    var module={exports:{}};
    __cache[key]=module;
    def(module,module.exports,__require(key));
    return module.exports;
  };
}
var entry=__require('index')('./index.js');
var api={getSudoku:entry.getSudoku};
if(typeof module!=='undefined'&&module.exports){module.exports=api;}
if(typeof window!=='undefined'){window.SudokuGen=api;}
if(typeof globalThis!=='undefined'){globalThis.SudokuGen=api;}
})();
