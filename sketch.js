const LOGO_FILE = "dotlogo.png";
const LOGO_WIDTH = 0.1;
const LOGO_MIN_W = 120;
const LOGO_TOP = 30;
const DOT_COLOR = [220, 65, 149];
const BG_COLOR = [255, 255, 255];
const LOGO_SWIPE_DIST = 120;
const LOGO_SWIPE_PAD = 40;
const LOGO_SWITCH_FADE = 500;
const LOGO_IDLE_TIME = 10000;
const HOME_LOGOS = [
  { file: "billboardlogo.png", type: "spin", size: 0.6 },
  { file: "highendbrandlogo.png", type: "fade", size: 1.2 },
  { file: "footballclublogo.png", type: "spin", size: 0.6 },
  { file: "alspixellogo.png", type: "pixel", size: 1 },
];
const HOME_SPIN_SPEED = 0.0015;
const HOME_WARP = 1.5;
const HOME_WARP_GRID = 20;
const PIXEL_COLOR = DOT_COLOR;
const HOP_STEP = 25;
const HOP_TIME = 180;
const HOP_HEIGHT = 0.35;
const HOP_PAUSE = 1000;
const REPEL_DIST = 6;
const REPEL_RADIUS = 120;
const REPEL_SMOOTH = 0.2;
const CD_COVER_FILE = "CDCover.png";
const CD_ITEMS = [
  { disc: "PRODUCTSCD.png", type: "slide", label: "productstext.png", page: "products" },
  { disc: "ARCHIVESCD.png", type: "slide", label: "archivestext.png", page: "archives" },
  { disc: "silvercd.png", type: "case", label: "decodeandothers.png", page: "decode" },
  { disc: "mp3playerpink.png", type: "player", label: "sounds.png" },
];
const PLAYER_SIZE = 0.8;
const PLAYER_SHADOW_ALPHA = 0.22;
const PLAYER_SHADOW_X = 0.04;
const PLAYER_SHADOW_Y = 0.02;
const PLAYER_SHADOW_BLUR = 0.07;
const PLAYER_POP = 0.06;
const PLAYER_POP_LIFT = 0.04;
const PLAYER_ON_FILE = "mp3playerpink_on.png";
const SCREEN_ON_TIME = 700;
const SCREEN_OFF_TIME = 180;
const PLAYER_MODEL_FILE = "mp3case.stl";
const PLAYER_MODEL_FRONT = -1;
const PLAYER_MODEL_CREASE = 35;
const PLAYER_MODEL_FOV = 20;
const PLAYER_DRAG_SPEED = 0.01;
const PLAYER_RETURN = 0.05;
const CD_START = -1;
const LOGO_INTRO_SCALE = 1;
const CASE_INSIDE_FILE = "caseinside.png";
const CASE_ANGLE = 165;
const CASE_SHIFT = 0.45;
const CASE_PERSP = 0.12;
const CASE_SHADE = 0.25;
const CASE_POP = 0.08;
const CASE_POP_LIFT = 0.04;
const CASE_STRIPS = 48;
const CASE_TRAY_FILE = "jewelcase.png";
const CASE_HUB_X = 0.54;
const CASE_HUB_Y = 0.506;
const CASE_DISC_SIZE = 0.93;
const CASE_BOOKLET = 0.94;
const CASE_PLASTIC_ALPHA = 0.18;
const CASE_LOGO_ONLY = true;
const CASE_LOGO_CUT = 40;
const CD_SIZE = 0.21;
const CD_Y = 0.55;
const CD_DISC_SIZE = 0.94;
const CD_COVER_SHIFT = 0.25;
const CD_DISC_OUT = 0.5;
const CD_SPIN = 0.02;
const CD_EASE = 0.1;
const SHADOW_ALPHA = 0.22;
const SHADOW_BLUR = 0.07;
const SHADOW_SKEW = 0.12;
const SHADOW_LIFT = 0.03;
const SHADOW_GROUND_ALPHA = 0.25;
const CD_SHADOW_ALPHA = 0.15;
const CD_SHADOW_X = 0.03;
const CD_SHADOW_Y = 0.015;
const CD_SHADOW_BLUR = 0.04;
const CD_GAP = 0.20;
const CD_FAR_SCALE = 0.5;
const CD_FAR_ALPHA = 0.5;
const CD_BLUR = 10;
const CD_SCROLL_STEP = 800;
const CD_SCROLL_EASE = 0.12;
const CD_SNAP_DELAY = 180;
const LABEL_HEIGHT = 0.16;
const LABEL_GAP = 0.12;
const LABEL_BUILD_TIME = 1200;
const LABEL_OUT_TIME = 800;
const LABEL_SPARK = 0.15;
const LABEL_FLICKER_MS = 70;
const COPYRIGHT_TEXT = "© als-05-0201-1213. All rights reserved.";
const COPYRIGHT_SIZE = 12;
const COPYRIGHT_BOTTOM = 19;
const COPYRIGHT_RISE = 10;
const PANEL_MARGIN = 0.04;
const PANEL_BORDER = 1.5;
const PANEL_X_SIZE = 14;
const PANEL_X_EDGE = 20;
const PANEL_TIME = 600;
const LOGO_LABEL_FILE = "Alsnumbertext.png";
const LOGO_LABEL_W = 1.3;
const LOGO_LABEL_GAP = 14;
const LOGO_SOUND_FILE = "brandsound.wav";
const BURST_DIST = 0.6;
const BURST_SPREAD = 0.7;
const BURST_OUT = 160;
const BURST_HOLD = 60;
const BURST_BACK = 900;
const RIPPLE_SIZE = 160;
const RIPPLE_GROW = 450;
const RIPPLE_FADE = 700;
const RIPPLE_ALPHA = 0.8;
const RIPPLE_LINES = 5;
const RIPPLE_WEIGHT = 1.5;
const LABEL_BOX_OUT = 400;
const LABEL_BOX_IN = 500;
const LABEL_BOX_SHADOW = 0.15;
const LABEL_BOX_BLUR = 12;
const MUSIC_FILES = [];
const MUSIC_VOLUME = 0.8;
const BG_DOT_GAP = 18;
const BG_DOT_SIZE = 9;
const BG_MAX_H = 0.7;
const BG_PEAK_FALL = 0.004;
const BG_GAIN = 2.2;
const BG_NOISE = 0.12;
const BG_PAN = 1.2;
const BG_ATTACK = 0.6;
const BG_RELEASE = 0.12;
const BG_MIN_HZ = 40;
const BG_MAX_HZ = 10000;
const MUSIC_BTN_MAIN = 0.62;
const MUSIC_BTN_SIDE = 0.42;
const MUSIC_BTN_GAP = 1.8;
const DECODE_WORDS = [
  { file: "decodeword.png", num: "decodenumber.png", page: "decode_sub" },
  { file: "othersword.png", num: "othersnumber.png", page: "others_sub" },
];
const DECODE_WORD_H = 0.09;
const DECODE_WORD_Y = [0.4, 0.6];
const DECODE_REPEL_DIST = 4;
const DECODE_REPEL_RADIUS = 100;
const DECODE_NUM_PER_LINE = 6;
const DECODE_NUM_FIT = 0.8;
const DECODE_CHART_LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ.";
const DECODE_CHART_COLS = 3;
const DECODE_CHART_SHOW = 3;
const DECODE_CHART_FADE = 0.2;
const DECODE_CHART_STEP = 150;
const DECODE_CHART_EASE = 0.12;
const DECODE_CHART_GLYPH = 0.38;
const DECODE_CHART_HEAD = 0.4;
const DECODE_CHART_GAP = 1.6;
const DECODE_CHART_DOT = 0.4;
const DECODE_CHART_LINE_ALPHA = 50;
const DOT_GLYPHS = {"A":[[0.5,0.0],[1.5,0.0],[2.5,0.0],[3.5,0.0],[0.0,1.0],[4.0,1.0],[0.0,2.0],[4.0,2.0],[0.0,3.0],[4.0,3.0],[0.0,4.0],[1.0,4.0],[2.0,4.0],[3.0,4.0],[4.0,4.0],[0.0,5.0],[4.0,5.0],[0.0,6.0],[4.0,6.0],[0.0,7.0],[4.0,7.0]],"B":[[0.0,0.0],[1.0,0.0],[2.0,0.0],[3.0,0.0],[0.0,1.0],[4.0,1.0],[0.0,2.0],[4.0,2.0],[0.0,3.0],[1.0,3.0],[2.0,3.0],[3.0,3.0],[0.0,4.0],[4.0,4.0],[0.0,5.0],[4.0,5.0],[0.0,6.0],[4.0,6.0],[0.0,7.0],[1.0,7.0],[2.0,7.0],[3.0,7.0]],"C":[[1.0,0.0],[2.0,0.0],[3.0,0.0],[0.0,1.0],[0.0,2.0],[0.0,3.0],[0.0,4.0],[0.0,5.0],[0.0,6.0],[1.0,7.0],[2.0,7.0],[3.0,7.0]],"D":[[0.0,0.0],[1.0,0.0],[2.0,0.0],[3.0,0.0],[0.0,1.0],[4.0,1.0],[0.0,2.0],[4.0,2.0],[0.0,3.0],[4.0,3.0],[0.0,4.0],[4.0,4.0],[0.0,5.0],[4.0,5.0],[0.0,6.0],[4.0,6.0],[0.0,7.0],[1.0,7.0],[2.0,7.0],[3.0,7.0]],"E":[[0.0,0.0],[1.0,0.0],[2.0,0.0],[3.0,0.0],[4.0,0.0],[0.0,1.0],[0.0,2.0],[0.0,3.0],[0.0,4.0],[1.0,4.0],[2.0,4.0],[3.0,4.0],[4.0,4.0],[0.0,5.0],[0.0,6.0],[0.0,7.0],[1.0,7.0],[2.0,7.0],[3.0,7.0],[4.0,7.0]],"F":[[0.0,0.0],[1.0,0.0],[2.0,0.0],[3.0,0.0],[4.0,0.0],[0.0,1.0],[0.0,2.0],[0.0,3.0],[0.0,4.0],[1.0,4.0],[2.0,4.0],[3.0,4.0],[4.0,4.0],[0.0,5.0],[0.0,6.0],[0.0,7.0]],"G":[[1.0,0.0],[2.0,0.0],[3.0,0.0],[0.0,1.0],[0.0,2.0],[0.0,3.0],[0.0,4.0],[0.0,5.0],[2.0,5.0],[3.0,5.0],[0.0,6.0],[3.0,6.0],[1.0,7.0],[2.0,7.0],[3.0,7.0]],"H":[[0.0,0.0],[4.0,0.0],[0.0,1.0],[4.0,1.0],[0.0,2.0],[4.0,2.0],[0.0,3.0],[4.0,3.0],[0.0,4.0],[1.0,4.0],[2.0,4.0],[3.0,4.0],[4.0,4.0],[0.0,5.0],[4.0,5.0],[0.0,6.0],[4.0,6.0],[0.0,7.0],[4.0,7.0]],"I":[[0.0,0.0],[0.0,1.0],[0.0,2.0],[0.0,3.0],[0.0,4.0],[0.0,5.0],[0.0,6.0],[0.0,7.0]],"J":[[4.0,0.0],[4.0,1.0],[4.0,2.0],[4.0,3.0],[4.0,4.0],[0.0,5.0],[4.0,5.0],[0.0,6.0],[4.0,6.0],[1.0,7.0],[2.0,7.0],[3.0,7.0]],"K":[[0.0,0.0],[4.0,0.0],[0.0,1.0],[2.75,1.25],[0.0,2.0],[1.5,2.5],[0.0,3.0],[1.0,3.5],[0.0,4.0],[1.5,4.5],[0.0,5.0],[2.75,5.75],[0.0,6.0],[0.0,7.0],[4.0,7.0]],"L":[[0.0,0.0],[0.0,1.0],[0.0,2.0],[0.0,3.0],[0.0,4.0],[0.0,5.0],[0.0,6.0],[0.0,7.0],[1.0,7.0],[2.0,7.0],[3.0,7.0]],"M":[[0.0,0.0],[5.0,0.0],[0.0,1.0],[1.0,1.0],[4.0,1.0],[5.0,1.0],[0.0,2.0],[2.0,2.0],[3.0,2.0],[5.0,2.0],[0.0,3.0],[2.5,3.0],[5.0,3.0],[0.0,4.0],[5.0,4.0],[0.0,5.0],[5.0,5.0],[0.0,6.0],[5.0,6.0],[0.0,7.0],[5.0,7.0]],"N":[[0.0,0.0],[4.0,0.0],[0.0,1.0],[1.0,1.0],[4.0,1.0],[0.0,2.0],[1.5,2.0],[4.0,2.0],[0.0,3.0],[2.0,3.0],[4.0,3.0],[0.0,4.0],[2.0,4.0],[4.0,4.0],[0.0,5.0],[2.5,5.0],[4.0,5.0],[0.0,6.0],[3.0,6.0],[4.0,6.0],[0.0,7.0],[4.0,7.0]],"O":[[1.0,0.0],[2.0,0.0],[3.0,0.0],[0.0,1.0],[4.0,1.0],[0.0,2.0],[4.0,2.0],[0.0,3.0],[4.0,3.0],[0.0,4.0],[4.0,4.0],[0.0,5.0],[4.0,5.0],[0.0,6.0],[4.0,6.0],[1.0,7.0],[2.0,7.0],[3.0,7.0]],"P":[[0.0,0.0],[1.0,0.0],[2.0,0.0],[3.0,0.0],[0.0,1.0],[4.0,1.0],[0.0,2.0],[4.0,2.0],[0.0,3.0],[1.0,3.0],[2.0,3.0],[3.0,3.0],[0.0,4.0],[0.0,5.0],[0.0,6.0],[0.0,7.0]],"Q":[[1.0,0.0],[2.0,0.0],[3.0,0.0],[0.0,1.0],[4.0,1.0],[0.0,2.0],[4.0,2.0],[0.0,3.0],[4.0,3.0],[0.0,4.0],[4.0,4.0],[0.0,5.0],[2.0,5.0],[4.0,5.0],[0.0,6.0],[3.0,6.0],[4.0,6.0],[1.0,7.0],[2.0,7.0],[3.0,7.0],[4.0,7.0]],"R":[[0.0,0.0],[1.0,0.0],[2.0,0.0],[3.0,0.0],[0.0,1.0],[4.0,1.0],[0.0,2.0],[4.0,2.0],[0.0,3.0],[1.0,3.0],[2.0,3.0],[3.0,3.0],[0.0,4.0],[1.0,4.0],[2.0,4.5],[0.0,5.0],[2.5,5.5],[0.0,6.0],[3.5,6.0],[0.0,7.0],[4.0,7.0]],"S":[[1.5,0.0],[2.5,0.0],[3.5,0.0],[4.5,0.0],[0.5,0.5],[0.0,1.5],[0.5,2.5],[1.5,3.5],[2.5,3.5],[3.5,3.5],[4.5,4.0],[5.0,5.0],[4.5,6.0],[0.5,7.0],[1.5,7.0],[2.5,7.0],[3.5,7.0]],"T":[[0.0,0.0],[1.0,0.0],[2.0,0.0],[3.0,0.0],[4.0,0.0],[2.0,1.0],[2.0,2.0],[2.0,3.0],[2.0,4.0],[2.0,5.0],[2.0,6.0],[2.0,7.0]],"U":[[0.0,0.0],[4.0,0.0],[0.0,1.0],[4.0,1.0],[0.0,2.0],[4.0,2.0],[0.0,3.0],[4.0,3.0],[0.0,4.0],[4.0,4.0],[0.0,5.0],[4.0,5.0],[0.0,6.0],[4.0,6.0],[1.0,7.0],[2.0,7.0],[3.0,7.0]],"V":[[0.0,0.0],[5.0,0.0],[0.5,1.0],[4.5,1.0],[0.5,2.0],[4.5,2.0],[1.0,3.0],[4.0,3.0],[1.0,4.0],[4.0,4.0],[1.5,5.0],[3.5,5.0],[2.0,6.0],[3.0,6.0],[2.5,7.0]],"W":[[0.0,0.0],[5.0,0.0],[0.0,1.0],[5.0,1.0],[0.0,2.0],[5.0,2.0],[0.0,3.0],[5.0,3.0],[0.0,4.0],[2.5,4.0],[5.0,4.0],[0.0,5.0],[2.0,5.0],[3.0,5.0],[5.0,5.0],[0.0,6.0],[1.0,6.0],[4.0,6.0],[5.0,6.0],[0.0,7.0],[5.0,7.0]],"X":[[0.0,0.0],[4.0,0.0],[0.5,1.0],[3.5,1.0],[1.0,2.0],[3.0,2.0],[1.5,3.0],[2.5,3.0],[1.5,4.0],[2.5,4.0],[1.0,5.0],[3.0,5.0],[0.5,6.0],[3.5,6.0],[0.0,7.0],[4.0,7.0]],"Y":[[0.0,0.0],[4.0,0.0],[0.5,1.0],[3.5,1.0],[1.0,2.0],[3.0,2.0],[1.5,3.0],[2.5,3.0],[2.0,4.0],[2.0,5.0],[2.0,6.0],[2.0,7.0]],"Z":[[0.0,0.0],[1.0,0.0],[2.0,0.0],[3.0,0.0],[4.0,0.0],[3.5,1.0],[3.0,2.0],[2.5,3.0],[2.0,4.0],[1.5,5.0],[1.0,6.0],[0.0,7.0],[1.0,7.0],[2.0,7.0],[3.0,7.0],[4.0,7.0]],"1":[[0.0,0.503],[1.008,0.002],[1.008,1.0],[1.008,1.995],[1.008,2.994],[1.008,3.99],[1.008,4.993],[1.008,5.993],[1.008,6.995]],"2":[[0.0,5.994],[0.001,6.991],[0.296,1.153],[0.758,5.155],[1.079,6.993],[1.096,0.284],[1.758,4.543],[2.155,6.993],[2.156,0.003],[2.756,3.931],[3.157,6.994],[3.239,0.305],[3.748,3.236],[3.978,1.153],[4.207,2.192],[4.207,6.992]],"3":[[0.0,6.106],[0.001,1.205],[0.848,0.296],[0.848,6.803],[0.929,3.475],[1.864,7.0],[1.865,0.003],[1.971,3.475],[2.915,0.188],[2.915,6.803],[3.009,3.495],[3.833,0.805],[3.833,6.106],[3.892,2.808],[3.977,4.151],[4.292,1.764],[4.292,5.131]],".":[[0,7]]};
const ARCHIVE_COLS = 4;
const ARCHIVE_STEP = 250;
const ARCHIVE_GROW = 500;
const ARCHIVE_WORDS = ["graphicsword.png", "videoswords.png", "photosword.png", "printsword.png"];
const ARCHIVE_WORD_FIT = 0.6;
const ARCHIVE_WORD_MARGIN = 40;
const ARCHIVE_PAGES = ["graphics", "videos", "photos", "prints"];
const ARCHIVE_COVERS = ["graphics/graphics_cover.jpg", "videos.mp4", "photos/0H0A9548.jpg", "prints/001.jpg"];
const ARCHIVE_NUMS = ["graphicsnumber.png", "videosnumber.png", "photosnumber.png", "printsnumber.png"];
const ARCHIVE_NUM_PER_LINE = 3;
const BOOK_DIR = "prints/";
const BOOK_PAGES = 108;
const BOOK_FLIP = 700;
const BOOK_SIDE = 120;
const BOOK_PAD = 60;
const BOOK_SHADOW = 0.18;
const BOOK_SWIPE = 60;
const BOOK_CLEAR = [35, 43];
const ARCHIVE_NUM_LINE_GAP = 3;
const PRODUCT_WORDS = ["outerword.png", "bottomword.png", "innerwearword.png"];
const PRODUCT_NUMS = ["outernumber.png", "bottomnumber.png", "innerwearnumber.png"];
const PRODUCT_PAGES = ["outer", "bottom", "innerwear"];
const PRODUCT_COVERS = ["covers/outer_cover.jpg", "covers/bottom_cover.jpg", "covers/innerwear_cover.jpg"];
const PRODUCT_WORD_FIT = 0.85;
const COVER_BRIGHTNESS = 0.8;
const PHOTO_FILES = [
  "0H0A0137.jpg", "0H0A9467.jpg", "0H0A9507.jpg", "0H0A9513.jpg",
  "0H0A9529.jpg", "0H0A9530.jpg", "0H0A9533.jpg", "0H0A9548.jpg",
  "0H0A9564.jpg", "0H0A9576.jpg", "0H0A9582.jpg", "0H0A9584.jpg",
  "0H0A9590.jpg", "0H0A9591.jpg", "0H0A9602.jpg", "0H0A9604.jpg",
  "0H0A9607.jpg", "0H0A9612.jpg", "0H0A9619.jpg", "0H0A9623.jpg",
  "0H0A9624.jpg", "0H0A9633.jpg", "0H0A9635.jpg", "0H0A9637.jpg",
  "0H0A9638.jpg", "0H0A9644.jpg", "0H0A9647.jpg", "0H0A9660.jpg",
  "0H0A9668.jpg", "0H0A9669.jpg", "0H0A9672.jpg", "0H0A9673.jpg",
  "0H0A9674.jpg", "0H0A9683.jpg", "0H0A9684.jpg", "0H0A9692.jpg",
  "0H0A9694.jpg", "0H0A9698.jpg", "0H0A9738.jpg", "0H0A9740.jpg",
  "0H0A9743.jpg", "0H0A9746.jpg", "0H0A9747.jpg", "0H0A9748.jpg",
  "0H0A9755.jpg", "0H0A9758.jpg", "0H0A9774.jpg", "0H0A9777.jpg",
  "0H0A9781.jpg", "0H0A9787.jpg", "0H0A9795.jpg",
];
const GRAPHIC_FILES = [
  "g01.jpg", "g02.jpg", "g03.jpg", "g04.jpg", "g05.jpg", "g06.jpg", "g07.jpg",
  "g08.jpg", "g09.jpg", "g10.jpg", "g11.jpg", "g12.jpg", "g13.jpg", "g14.jpg", "g15.jpg", "g16.jpg",
];
const GALLERIES = {
  outer: [
    "outer/outer1.jpg", "outer/outer2.jpg", "outer/outer3.jpg", "outer/outer4.jpg",
    "outer/outer5.jpg", "outer/outer6.jpg", "outer/outer7.jpg", "outer/outer8.jpg",
  ],
  bottom: ["bottom/bottom1.jpg", "bottom/bottom2.jpg", "bottom/bottom3.jpg", "bottom/bottom4.jpg"],
  photos: PHOTO_FILES.map((f) => "photos/" + f),
  graphics: GRAPHIC_FILES.map((f) => "graphics/" + f),
  innerwear: ["innerwear/innerwear1.jpg", "innerwear/innerwear2.jpg", "innerwear/innerwear3.jpg", "innerwear/innerwear4.jpg"],
};
const GAL_LEFT = 90;
const GAL_PAD = 50;
const GAL_ARROW = 18;
const GAL_ARROW_GAP = 40;
const GAL_SLIDE = 450;
const GAL_CENTER = { photos: true, graphics: true };
const GAL_THUMBS = { photos: "photos/thumbs/", graphics: "graphics/thumbs/" };
const GAL_CENTER_SIDE = 110;
const INDEX_BTN = 14;
const VIDEO_FILE = "videos.mp4";
const VIDEO_SIDE = 110;
const VIDEO_PAD = 60;
const VIDEO_PLAY = 70;
const VIDEO_BAR_GAP = 14;
const INDEX_W = 0.72;
const INDEX_H = 0.78;
const INDEX_COLS = 4;
const INDEX_PAD = 50;
const INDEX_GAP = 12;
const INDEX_TIME = 250;
const GAL_PRICES = { outer: "\u20A9745,000", bottom: "\u20A9325,000", innerwear: "\u20A945,000" };
const PRICE_SIZE = 13;
const PRICE_MARGIN = 40;
const BUY_W = 70;
const BUY_H = 16;
const BUY_GAP = 8;
const SAVED_TEXT = "saved";
const SAVED_SIZE = 36;
const SAVED_HOLD = 400;
const SAVED_FADE = 900;
const ARCHIVE_POP_SCALE = 0.03;
const ARCHIVE_POP_LIFT = 12;
const ARCHIVE_POP_SHADOW = 0.25;
const ARCHIVE_POP_BLUR = 30;

let logoImg = null;
let logoDots = [];
let cdCover = null;
let cdDiscs = [];
let caseInside = null;
let caseTray = null;
let cdOpen = [];
let cdAngle = [];
let cdScrollTarget = CD_START;
let cdScroll = CD_START;
let lastWheel = 0;
let hqCache = {};
let labelDots = [];
let labelImgs = [];
let labelV = [];
let lastFrameMs = 0;
let cdHoverIdx = -1;
let panelPage = null;
let panelOpen = false;
let panelV = 0;
let panelLast = 0;
let panelXHover = false;
let logoLabelImg = null;
let logoLabelDots = [];
let logoLabelV = 0;
let logoLabelLast = 0;
let screenStart = [];
let screenA = [];
let playerOnImg = null;
let logoSound = null;
let logoSoundPlaying = false;
let logoBox = null;
let burstStart = -1;
let ripples = [];
let homeLogoImgs = [];
let homeSquares = [];
let homeBounds = [];
let warpC = [];
let warpOff = [];
let logoCur = 0;
let logoPrev = -1;
let logoSwitchAt = -1e9;
let logoLastAct = 0;
let logoSwipeAcc = 0;
let logoWasOver = false;
let logoOverNow = false;
let logoSwipeLast = 0;
let logoSwipeLock = false;
let logoSwipeAbs = 0;
let playerModel = null;
let playerRotX = 0;
let playerRotY = 0;
let playerDrag = false;
let labelBox = null;
let labelBoxV = 1;
let music = null;
let musicIdx = 0;
let musicWant = true;
let musicBtns = [];
let mic = { started: false, ready: false, mono: true, ctx: null, anL: null, anR: null, dL: null, dR: null };
let bgRows = [];
let bgBal = [];
let bgPeak = [];
let decodeWords = [];
let decodeHover = null;
let subPage = null;
let subOpen = false;
let subV = 0;
let panelBackHover = false;
let decodeV = 0;
let decodeNums = [];
let decodeNumV = [];
let decodeLetV = [];
let decodeChart = null;
let decodeChartV = 0;
let decodeChartScroll = 0;
let decodeChartTarget = 0;
let grids = {
  archives: { t: 0, words: [], nums: [], hover: [], numV: [], letV: [], pages: ARCHIVE_PAGES, covers: ARCHIVE_COVERS, coverImgs: [] },
  products: { t: 0, words: [], nums: [], hover: [], numV: [], letV: [], pages: PRODUCT_PAGES, covers: PRODUCT_COVERS, coverImgs: [], fit: PRODUCT_WORD_FIT },
};
let gridHoverPage = null;
let galImgs = {};
let galIdx = 0;
let galPrev = -1;
let galDir = 1;
let galT = 1;
let bookImgs = [];
let bookIdx = 0;
let bookFrom = 0;
let bookT = 1;
let bookSwipeAcc = 0;
let bookSwipeLast = 0;
let bookSwipeLock = false;
let galArrowHover = 0;
let galBuyHover = false;
let galThumbs = {};
let galIndexBtnHover = false;
let indexOpen = false;
let indexV = 0;
let indexScroll = 0;
let indexScrollTarget = 0;
let indexXHover = false;
let indexThumbHover = -1;
let indexBox = null;
let videoEl = null;
let videoHover = false;
let videoBarHover = null;
let videoPausedMusic = false;
let savedStart = -1;

function setup() {
  createCanvas(windowWidth, windowHeight);
  fetch(PLAYER_MODEL_FILE)
    .then((r) => { if (!r.ok) throw 0; return r.arrayBuffer(); })
    .then((buf) => { playerModel = initPlayerModel(buf); })
    .catch(() => { console.log("3D 모델을 못 찾았어요: " + PLAYER_MODEL_FILE); });
  setupMusic();
  startMic();
  logoSound = new Audio(LOGO_SOUND_FILE);
  logoSound.preload = "auto";
  logoSound.addEventListener("playing", () => { startBurst(); });
  logoSound.addEventListener("ended", () => { logoSoundPlaying = false; });
  logoSound.addEventListener("error", () => {
    logoSoundPlaying = false;
    console.log("로고 사운드를 못 찾았어요: " + LOGO_SOUND_FILE);
  });
  loadImage(
    LOGO_FILE,
    (img) => {
      logoImg = img;
      logoDots = buildDots(img);
    },
    () => { console.log("로고 사진을 못 찾았어요: " + LOGO_FILE); }
  );
  HOME_LOGOS.forEach((L, i) => {
    loadImage(
      L.file,
      (img) => {
        homeLogoImgs[i] = L.type === "pixel" ? img : tintLogo(img);
        if (L.type === "pixel") {
          homeSquares[i] = orderSquares(findBlobs(img));
          homeBounds[i] = squaresBounds(homeSquares[i], img);
        }
      },
      () => { console.log("로고 사진을 못 찾았어요: " + L.file); }
    );
  });
  loadImage(
    LOGO_LABEL_FILE,
    (img) => {
      logoLabelImg = img;
      logoLabelDots = findBlobs(img).map((q) => ({
        x: q.x + q.w / 2, y: q.y + q.h / 2, r: (q.w + q.h) / 4,
        u: Math.random(), s: Math.random() * 1000,
      }));
    },
    () => { console.log("로고 아래 글자 사진을 못 찾았어요: " + LOGO_LABEL_FILE); }
  );
  loadGridFiles(grids.archives, ARCHIVE_WORDS, ARCHIVE_NUMS);
  loadGridFiles(grids.products, PRODUCT_WORDS, PRODUCT_NUMS);
  for (const k in GALLERIES) {
    galImgs[k] = [];
    galThumbs[k] = [];
  }
  DECODE_WORDS.forEach((dw, i) => {
    loadImage(
      dw.file,
      (img) => {
        decodeWords[i] = {
          img, page: dw.page,
          dots: findBlobs(img).map((q) => ({
            x: q.x + q.w / 2, y: q.y + q.h / 2, r: (q.w + q.h) / 4,
            u: Math.random(), s: Math.random() * 1000,
          })),
        };
      },
      () => { console.log("글자 사진을 못 찾았어요: " + dw.file); }
    );
    loadImage(
      dw.num,
      (img) => { decodeNums[i] = layoutNumberWord(img, DECODE_NUM_PER_LINE); },
      () => { console.log("숫자 사진을 못 찾았어요: " + dw.num); }
    );
  });
  loadImage(
    CD_COVER_FILE,
    (img) => { cdCover = img; },
    () => { console.log("커버 사진을 못 찾았어요: " + CD_COVER_FILE); }
  );
  loadImage(
    CASE_TRAY_FILE,
    (img) => { caseTray = img; },
    () => { console.log("케이스 사진을 못 찾았어요: " + CASE_TRAY_FILE); }
  );
  loadImage(
    PLAYER_ON_FILE,
    (img) => { playerOnImg = img; },
    () => { console.log("켜진 화면 사진을 못 찾았어요: " + PLAYER_ON_FILE); }
  );
  loadImage(
    CASE_INSIDE_FILE,
    (img) => { caseInside = img; },
    () => { console.log("케이스 안쪽 사진이 아직 없어요: " + CASE_INSIDE_FILE); }
  );
  CD_ITEMS.forEach((item, i) => {
    const file = item.disc;
    cdOpen[i] = 0;
    cdAngle[i] = 0;
    labelV[i] = 0;
    if (item.label) {
      loadImage(
        item.label,
        (img) => {
          labelImgs[i] = img;
          labelDots[i] = findBlobs(img).map((q) => ({
            x: q.x + q.w / 2, y: q.y + q.h / 2, r: (q.w + q.h) / 4,
            u: Math.random(), s: Math.random() * 1000,
          }));
        },
        () => { console.log("글자 사진을 못 찾았어요: " + item.label); }
      );
    }
    loadImage(
      file,
      (img) => { cdDiscs[i] = img; },
      () => { console.log("CD 사진을 못 찾았어요: " + file); }
    );
  });
}

function draw() {
  background(BG_COLOR[0], BG_COLOR[1], BG_COLOR[2]);
  drawMicDots();
  drawRipples();
  drawCD();
  lastFrameMs = millis();
  drawLogo();
  drawCopyright();
  drawPanel();
  const overPage = (cdHoverIdx >= 0 && CD_ITEMS[cdHoverIdx].page) || (overLogo() && !logoSoundPlaying) || overMusicBtn() !== null;
  const overPlayer = playerModel && cdHoverIdx >= 0 && CD_ITEMS[cdHoverIdx].type === "player";
  if (playerDrag) cursor("grabbing");
  else if (!panelOpen && overPlayer) cursor("grab");
  else cursor((panelOpen ? (panelXHover || panelBackHover || decodeHover || gridHoverPage || galArrowHover || galBuyHover || galIndexBtnHover || indexXHover || indexThumbHover >= 0 || videoHover || videoBarHover !== null) : overPage) ? HAND : ARROW);
}

function pauseIdleCoverVideos() {
  const now = millis();
  for (const k in grids) {
    const G = grids[k];
    if (!G.coverImgs) continue;
    for (const v of G.coverImgs) {
      if (v && v.tagName === "VIDEO" && !v.paused && now - (v.lastDrawn || 0) > 300) v.pause();
    }
  }
}

function drawPanel() {
  pauseIdleCoverVideos();
  const now = millis();
  const dt = min(100, now - (panelLast || now));
  panelLast = now;
  if (panelOpen) panelV = min(1, panelV + dt / PANEL_TIME);
  else panelV = max(0, panelV - dt / PANEL_TIME);
  if (subOpen) subV = min(1, subV + dt / PANEL_TIME);
  else subV = max(0, subV - dt / PANEL_TIME);
  panelXHover = false;
  panelBackHover = false;
  decodeHover = null;
  gridHoverPage = null;
  galArrowHover = 0;
  galBuyHover = false;
  galIndexBtnHover = false;
  videoHover = false;
  videoBarHover = null;
  if (videoEl && !videoEl.paused && !(subOpen && subPage === "videos")) videoPause();
  indexXHover = false;
  indexThumbHover = -1;
  if (indexOpen && !(subOpen && GAL_THUMBS[subPage])) indexOpen = false;
  indexV = indexOpen ? min(1, indexV + dt / INDEX_TIME) : max(0, indexV - dt / INDEX_TIME);
  galT = min(1, galT + dt / GAL_SLIDE);
  if (subOpen && subPage === "decode_sub") decodeChartV = min(1, decodeChartV + dt / LABEL_BUILD_TIME);
  if (subV <= 0.001) {
    decodeChartV = 0;
    decodeChartScroll = decodeChartTarget = 0;
  }
  if (panelOpen && panelPage === "decode") decodeV = min(1, decodeV + dt / LABEL_BUILD_TIME);
  if (panelOpen && grids[panelPage]) grids[panelPage].t += dt;
  if (panelV <= 0.001) {
    decodeV = 0;
    decodeNumV = [];
    decodeLetV = [];
    for (const k in grids) {
      grids[k].t = 0;
      grids[k].hover = [];
      grids[k].numV = [];
      grids[k].letV = [];
    }
  }
  if (panelV <= 0.001) return;
  const onTop = panelOpen && panelV > 0.5 && !subOpen && subV < 0.001;
  const xh = drawPanelFrame(easeInOut(panelV), false, (x, y, w, h) => {
    if (panelPage === "decode") drawDecodeMenu(x, y, w, h, onTop, dt);
    if (panelPage === "archives") drawArchiveGrid(grids.archives, ARCHIVE_WORDS.length, x, y, w, h, onTop, dt);
    if (panelPage === "products") drawArchiveGrid(grids.products, PRODUCT_WORDS.length, x, y, w, h, onTop, dt);
  });
  panelXHover = onTop && xh;
  if (subV > 0.001) {
    const subOn = subOpen && subV > 0.5;
    const bh = drawPanelFrame(easeInOut(subV), true, (x, y, w, h) => {
      if (GALLERIES[subPage]) drawGallery(subPage, x, y, w, h, subOn && !indexOpen && indexV < 0.01);
      if (subPage === "videos") drawVideo(x, y, w, h, subOn);
      if (subPage === "prints") drawBook(x, y, w, h, subOn);
      if (subPage === "decode_sub") drawDecodeChart(x, y, w, h, dt);
      drawSaved(x, y, w, h);
      if (indexV > 0.001) drawIndex(subPage, x, y, w, h, subOn && indexOpen);
    });
    panelBackHover = subOpen && subV > 0.5 && bh;
  }
}

function drawPanelFrame(v, back, content) {
  const m = min(width, height) * PANEL_MARGIN;
  const w = width - m * 2, h = height - m * 2;
  const x = m, y = m;
  const ctx = drawingContext;

  push();
  if (v < 0.999) {
    ctx.beginPath();
    ctx.rect(x - PANEL_BORDER * 2, y - PANEL_BORDER * 2, (w + PANEL_BORDER * 4) * v, h + PANEL_BORDER * 4);
    ctx.clip();
  }

  fill(255);
  stroke(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2]);
  strokeWeight(PANEL_BORDER);
  rect(x, y, w, h);

  if (content) content(x, y, w, h);

  const cx = x + PANEL_X_EDGE + PANEL_X_SIZE / 2;
  const cy = y + PANEL_X_EDGE + PANEL_X_SIZE / 2;
  stroke(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2]);
  const hover = abs(mouseX - cx) < PANEL_X_SIZE && abs(mouseY - cy) < PANEL_X_SIZE;
  const r = PANEL_X_SIZE / 2;
  strokeWeight(hover ? 2.2 : 1.5);
  if (back) {
    line(cx + r * 0.4, cy - r, cx - r * 0.6, cy);
    line(cx - r * 0.6, cy, cx + r * 0.4, cy + r);
  } else {
    line(cx - r, cy - r, cx + r, cy + r);
    line(cx + r, cy - r, cx - r, cy + r);
  }
  noStroke();
  pop();

  if (v < 0.999) {
    const ex = x + w * v;
    stroke(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2]);
    strokeWeight(PANEL_BORDER);
    line(ex, y, ex, y + h);
    noStroke();
  }
  return hover;
}

function layoutNumberWord(img, perLine) {
  const raw = findBlobs(img).map((q) => ({ x: q.x + q.w / 2, y: q.y + q.h / 2, r: (q.w + q.h) / 4 }));
  if (!raw.length) return null;
  let minY = Infinity, maxY = -Infinity;
  for (const d of raw) { minY = min(minY, d.y); maxY = max(maxY, d.y); }
  const pitch = (maxY - minY) / 7;
  raw.sort((a, b) => a.x - b.x);
  const groups = [];
  let cur = [raw[0]];
  for (let k = 1; k < raw.length; k++) {
    if (raw[k].x - cur[cur.length - 1].x > pitch * 4.5) {
      groups.push(cur);
      cur = [];
    }
    cur.push(raw[k]);
  }
  groups.push(cur);
  const lines = [];
  for (let k = 0; k < groups.length; k += perLine) lines.push(groups.slice(k, k + perLine));
  const lineW = lines.map((ln) => {
    const a = ln[0], b = ln[ln.length - 1];
    return b[b.length - 1].x - a[0].x;
  });
  const blockW = max(...lineW);
  const lineH = pitch * (7 + ARCHIVE_NUM_LINE_GAP);
  const r0 = raw[0].r;
  const dots = [];
  lines.forEach((ln, li) => {
    const x0 = ln[0][0].x;
    const sx = (blockW - lineW[li]) / 2;
    for (const g of ln) for (const d of g) {
      dots.push({
        x: d.x - x0 + sx + r0, y: d.y - minY + li * lineH + r0, r: d.r,
        u: Math.random(), s: Math.random() * 1000,
      });
    }
  });
  return { dots, w: blockW + r0 * 2, h: (lines.length - 1) * lineH + pitch * 7 + r0 * 2 };
}

function flickerOn(d, v, step) {
  const t2 = d.u * (1 - LABEL_SPARK) + LABEL_SPARK;
  if (v >= t2) return true;
  if (v >= t2 - LABEL_SPARK) return dotRand(d.s + step * 7.13) < 0.5;
  return false;
}

function loadGridFiles(G, words, nums) {
  words.forEach((f, i) => {
    loadImage(
      f,
      (img) => {
        G.words[i] = {
          img,
          dots: findBlobs(img).map((q) => ({
            x: q.x + q.w / 2, y: q.y + q.h / 2, r: (q.w + q.h) / 4,
            u: Math.random(), s: Math.random() * 1000,
          })),
        };
      },
      () => { console.log("글자 사진을 못 찾았어요: " + f); }
    );
  });
  nums.forEach((f, i) => {
    loadImage(
      f,
      (img) => { G.nums[i] = layoutNumberWord(img, ARCHIVE_NUM_PER_LINE); },
      () => { console.log("숫자 사진을 못 찾았어요: " + f); }
    );
  });
}

function isVideoFile(f) {
  return /\.(mp4|mov|webm|m4v)$/i.test(f);
}

function coverImg(G, c) {
  if (!G.covers[c]) return null;
  if (isVideoFile(G.covers[c])) {
    let v = G.coverImgs[c];
    if (!v) {
      v = document.createElement("video");
      v.src = encodeURI(G.covers[c]);
      v.muted = true;
      v.loop = true;
      v.playsInline = true;
      v.autoplay = true;
      v.preload = "auto";
      v.addEventListener("error", () => { console.log("영상을 못 찾았어요: " + G.covers[c]); });
      G.coverImgs[c] = v;
    }
    v.lastDrawn = millis();
    if (v.paused) {
      const pr = v.play();
      if (pr && pr.catch) pr.catch(() => {});
    }
    return v.readyState >= 2 ? v : null;
  }
  if (!G.coverImgs[c]) {
    const im = new Image();
    im.onerror = () => { console.log("사진을 못 찾았어요: " + G.covers[c]); };
    im.src = encodeURI(G.covers[c]);
    G.coverImgs[c] = im;
  }
  const im = G.coverImgs[c];
  return im.complete && im.naturalWidth ? im : null;
}

function drawCover(G, c, ux, uy, uw, uh, e, T, rx0, ry0, rx1, ry1, hoverP) {
  const im = coverImg(G, c);
  if (!im || e <= 0) return;
  const isVid = im.tagName === "VIDEO";
  const iw = isVid ? im.videoWidth : im.width, ih = isVid ? im.videoHeight : im.height;
  if (!iw || !ih) return;
  const k = max(uw / iw, uh / ih);
  const srcW = uw / k, srcH = uh / k;
  const sx0 = (iw - srcW) / 2, sy0 = (ih - srcH) / 2;
  const src = isVid ? im : hqSource("cover_" + G.covers[c], im, iw * k);
  const r = isVid ? 1 : src.width / iw;
  const slide = (1 - e) * uh * (c % 2 === 0 ? -1 : 1);
  const [fx0, fy0] = T(ux, uy + slide);
  const [fx1, fy1] = T(ux + uw, uy + uh + slide);
  const bright = lerp(COVER_BRIGHTNESS, 1, constrain(hoverP || 0, 0, 1));
  const ctx = drawingContext;
  const inset = PANEL_BORDER / 2;
  ctx.save();
  ctx.beginPath();
  ctx.rect(rx0 + inset, ry0 + inset, rx1 - rx0 - inset * 2, ry1 - ry0 - inset * 2);
  ctx.clip();
  ctx.drawImage(src, sx0 * r, sy0 * r, srcW * r, srcH * r, fx0, fy0, fx1 - fx0, fy1 - fy0);
  if (bright < 0.999) {
    ctx.fillStyle = "rgba(0,0,0," + (1 - bright) + ")";
    ctx.fillRect(rx0, ry0, rx1 - rx0, ry1 - ry0);
  }
  ctx.restore();
}

function drawArchiveGrid(G, cols, x, y, w, h, active, dt) {
  const archiveT = G.t, archiveWords = G.words, archiveNums = G.nums;
  const archiveHover = G.hover, archiveNumV = G.numV, archiveLetV = G.letV;
  const ARCHIVE_COLS = cols;
  const bw = w / ARCHIVE_COLS;
  let maxW = 0;
  for (const aw of archiveWords) if (aw) maxW = max(maxW, aw.img.width);
  const sc = maxW ? bw * (G.fit || ARCHIVE_WORD_FIT) / maxW : 0;
  const nsc = maxW ? bw * ARCHIVE_WORD_FIT / maxW : 0;
  const step = floor(millis() / LABEL_FLICKER_MS);
  const order = [];
  const overs = [];
  for (let c = 0; c < ARCHIVE_COLS; c++) {
    const t = constrain((archiveT - c * ARCHIVE_STEP) / ARCHIVE_GROW, 0, 1);
    const bx = x + c * bw;
    const over = active && t >= 1 && mouseX > bx && mouseX < bx + bw && mouseY > y && mouseY < y + h;
    overs[c] = over;
    if (over && G.pages && G.pages[c]) gridHoverPage = G.pages[c];
    const hv = lerp(archiveHover[c] || 0, over ? 1 : 0, CD_EASE);
    archiveHover[c] = hv < 0.001 ? 0 : hv;
    const ready = t >= 1;
    const nv = archiveNumV[c] || 0, lv = archiveLetV[c] || 0;
    archiveNumV[c] = ready && !over ? min(1, nv + dt / LABEL_BUILD_TIME) : max(0, nv - dt / LABEL_OUT_TIME);
    archiveLetV[c] = ready && over ? min(1, lv + dt / LABEL_BUILD_TIME) : max(0, lv - dt / LABEL_OUT_TIME);
    order.push(c);
  }
  order.sort((a, b) => archiveHover[a] - archiveHover[b]);
  for (const c of order) {
    const t = constrain((archiveT - c * ARCHIVE_STEP) / ARCHIVE_GROW, 0, 1);
    if (t <= 0) continue;
    const e = easeInOut(t);
    const p = easeInOut(archiveHover[c]);
    const s2 = 1 + ARCHIVE_POP_SCALE * p;
    const ccx = x + c * bw + bw / 2, ccy = y + h / 2;
    const lift = ARCHIVE_POP_LIFT * p;
    const T = (px, py) => [ccx + (px - ccx) * s2, ccy + (py - ccy) * s2 - lift];
    const bh = h * e;
    const by = c % 2 === 0 ? y : y + h - bh;
    const [rx0, ry0] = T(x + c * bw, by);
    const [rx1, ry1] = T(x + (c + 1) * bw, by + bh);
    if (p > 0.001) softShadow([[rx0, ry0], [rx1, ry0], [rx1, ry1], [rx0, ry1]], null, ARCHIVE_POP_SHADOW * p, ARCHIVE_POP_BLUR);
    fill(255);
    stroke(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2]);
    strokeWeight(PANEL_BORDER);
    rect(rx0, ry0, rx1 - rx0, ry1 - ry0);
    noStroke();
    if (G.covers) drawCover(G, c, x + c * bw, y, bw, h, e, T, rx0, ry0, rx1, ry1, p);
    if (!sc) continue;
    const bottom = c % 2 === 0;
    const aw = archiveWords[c];
    const lv = archiveLetV[c] || 0;
    if (aw) {
      const tw = aw.img.width * sc, th = aw.img.height * sc;
      const x0 = ccx - tw / 2;
      const y0 = bottom ? y + h - ARCHIVE_WORD_MARGIN - th : y + ARCHIVE_WORD_MARGIN;
      fill(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2]);
      if (lv > 0) {
        for (const d of aw.dots) {
          if (!flickerOn(d, lv, step)) continue;
          const [qx, qy] = T(x0 + d.x * sc, y0 + d.y * sc);
          circle(qx, qy, d.r * 2 * sc * s2);
        }
      }
    }
    fill(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2]);
    const nw = archiveNums[c];
    const nv = archiveNumV[c] || 0;
    if (nw && nv > 0) {
      const tw = nw.w * nsc, th = nw.h * nsc;
      const x0 = ccx - tw / 2;
      const y0 = bottom ? y + h - ARCHIVE_WORD_MARGIN - th : y + ARCHIVE_WORD_MARGIN;
      for (const d of nw.dots) {
        if (!flickerOn(d, nv, step)) continue;
        const [qx, qy] = T(x0 + d.x * nsc, y0 + d.y * nsc);
        circle(qx, qy, d.r * 2 * nsc * s2);
      }
    }
  }
}

function drawPrice(key, x, y, w, h, active) {
  const price = GAL_PRICES[key];
  if (price) {
    const bx = x + w - PRICE_MARGIN - BUY_W, by = y + h - PRICE_MARGIN - BUY_H;
    galBuyHover = active && mouseX > bx && mouseX < bx + BUY_W && mouseY > by && mouseY < by + BUY_H;
    noStroke();
    fill(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2]);
    textFont("Helvetica");
    textSize(PRICE_SIZE);
    textAlign(RIGHT, BOTTOM);
    text(price, x + w - PRICE_MARGIN, by - BUY_GAP);
    fill(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2], galBuyHover ? 200 : 255);
    rect(bx, by, BUY_W, BUY_H);
  }
}

function drawSaved(x, y, w, h) {
  if (savedStart >= 0) {
    const t = millis() - savedStart;
    if (t > SAVED_HOLD + SAVED_FADE) {
      savedStart = -1;
      return;
    }
    const a = t < SAVED_HOLD ? 1 : 1 - (t - SAVED_HOLD) / SAVED_FADE;
    noStroke();
    fill(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2], 255 * a);
    textFont("Helvetica");
    textSize(SAVED_SIZE);
    textAlign(CENTER, CENTER);
    text(SAVED_TEXT, x + w / 2, y + h / 2);
  }
}

function galGo(d) {
  if (subPage === "prints") {
    bookGo(d);
    return;
  }
  const list = GALLERIES[subPage];
  if (!list || list.length < 2) return;
  galPrev = galIdx;
  galIdx = (galIdx + d + list.length) % list.length;
  galDir = d;
  galT = 0;
}

function bookList() {
  const n = BOOK_PAGES % 2 === 0 ? BOOK_PAGES : BOOK_PAGES + 1;
  return n;
}

function bookPageFile(i) {
  const n = bookList();
  let p = i;
  if (n !== BOOK_PAGES) {
    if (i === n - 2) return null;
    if (i === n - 1) p = BOOK_PAGES - 1;
  }
  const clear = p + 1 >= BOOK_CLEAR[0] && p + 1 <= BOOK_CLEAR[1];
  return BOOK_DIR + String(p + 1).padStart(3, "0") + (clear ? ".png" : ".jpg");
}

function bookImg(i) {
  const n = bookList();
  if (i < 0 || i >= n) return null;
  const f = bookPageFile(i);
  if (!f) return null;
  if (!bookImgs[i]) {
    const im = new Image();
    im.onerror = () => { console.log("책 페이지를 못 찾았어요: " + f); };
    im.src = encodeURI(f);
    bookImgs[i] = im;
  }
  return bookImgs[i].complete && bookImgs[i].naturalWidth ? bookImgs[i] : null;
}

function bookIsClear(i) {
  const f = bookPageFile(i);
  return !!f && f.endsWith(".png");
}

function bookGo(d) {
  const L = bookList() / 2;
  const next = constrain(bookIdx + d, 0, L);
  if (next === bookIdx) return;
  if (bookT < 1) bookT = 1;
  bookFrom = bookIdx;
  bookIdx = next;
  bookT = 0;
}

function drawBook(x, y, w, h, active) {
  const n = bookList();
  const L = n / 2;
  bookT = min(1, bookT + deltaTime / BOOK_FLIP);
  const e = easeInOut(bookT);
  const pw = min((w - BOOK_SIDE * 2) / 2, h - BOOK_PAD * 2);
  const ph = pw;
  const off = (s) => (s === 0 ? -pw / 2 : s === L ? pw / 2 : 0);
  const flipping = bookT < 1 && bookFrom !== bookIdx;
  const sx = x + w / 2 + (flipping ? lerp(off(bookFrom), off(bookIdx), e) : off(bookIdx));
  const ty = y + h / 2 - ph / 2;
  for (let k = -4; k <= 4; k++) {
    bookImg(bookIdx * 2 - 1 + k);
  }
  const ctx = drawingContext;
  const keep = {};
  const page = (i, px, pwid, flip) => {
    if (i < 0 || i >= n || pwid <= 0.5) return;
    const im = bookImg(i);
    const hh = ph * (1 + 0.04 * flip);
    const yy = ty - (hh - ph) / 2;
    if (im) {
      const ck = "book_" + i;
      keep[ck] = true;
      ctx.drawImage(hqSource(ck, im, pw), px, yy, pwid, hh);
    } else if (!bookIsClear(i)) {
      ctx.fillStyle = "#fff";
      ctx.fillRect(px, yy, pwid, hh);
    }
  };
  let lo = bookIdx, leftI = -1, rightI = -1;
  if (flipping) lo = min(bookFrom, bookIdx);
  leftI = lo > 0 ? lo * 2 - 1 : -1;
  rightI = (flipping ? lo + 1 : lo) < L ? (flipping ? lo + 1 : lo) * 2 : -1;
  const th = flipping ? (bookIdx > bookFrom ? e * PI : (1 - e) * PI) : 0;
  const leafRight = flipping && Math.cos(th) >= 0;
  const hasL = leftI >= 0 || (flipping && !leafRight);
  const hasR = rightI >= 0 || leafRight;
  const lwNow = pw * abs(Math.cos(th));
  const bx0 = leftI >= 0 ? sx - pw : hasL ? sx - lwNow : sx;
  const bx1 = rightI >= 0 ? sx + pw : hasR ? sx + lwNow : sx;
  if (bx1 > bx0) softShadow([[bx0, ty], [bx1, ty], [bx1, ty + ph], [bx0, ty + ph]], null, BOOK_SHADOW, 30);
  if (leftI >= 0 && bookIsClear(leftI) && leftI - 2 >= 1) page(leftI - 2, sx - pw, pw, 0);
  if (rightI >= 0 && bookIsClear(rightI) && rightI + 2 <= n - 2) page(rightI + 2, sx, pw, 0);
  if (leftI >= 0) page(leftI, sx - pw, pw, 0);
  if (rightI >= 0) page(rightI, sx, pw, 0);
  if (leftI >= 0 && rightI >= 0) {
    const gr = ctx.createLinearGradient(sx - pw * 0.06, 0, sx + pw * 0.06, 0);
    gr.addColorStop(0, "rgba(0,0,0,0)");
    gr.addColorStop(0.5, "rgba(0,0,0,0.12)");
    gr.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = gr;
    ctx.fillRect(sx - pw * 0.06, ty, pw * 0.12, ph);
  }
  if (flipping) {
    const leaf = lo;
    const c = Math.cos(th), sn = Math.sin(th);
    const lw = pw * abs(c);
    if (c >= 0) {
      page(leaf * 2, sx, lw, sn);
      ctx.fillStyle = "rgba(0,0,0," + (0.18 * sn) + ")";
      ctx.fillRect(sx, ty - ph * 0.02 * sn, lw, ph * (1 + 0.04 * sn));
    } else {
      page(leaf * 2 + 1, sx - lw, lw, sn);
      ctx.fillStyle = "rgba(0,0,0," + (0.12 * sn) + ")";
      ctx.fillRect(sx - lw, ty - ph * 0.02 * sn, lw, ph * (1 + 0.04 * sn));
    }
  }
  for (const ck in hqCache) {
    if (ck.startsWith("book_") && !keep[ck]) delete hqCache[ck];
  }
  const cy = y + h / 2;
  const lx = x + BOOK_SIDE / 2, rx = x + w - BOOK_SIDE / 2;
  const r = GAL_ARROW / 2;
  const canL = bookIdx > 0, canR = bookIdx < L;
  const overPageL = active && canL && mouseX > bx0 && mouseX < sx && mouseY > ty && mouseY < ty + ph;
  const overPageR = active && canR && mouseX > sx && mouseX < bx1 && mouseY > ty && mouseY < ty + ph;
  const overL = active && canL && abs(mouseX - lx) < GAL_ARROW * 1.5 && abs(mouseY - cy) < GAL_ARROW * 1.5;
  const overR = active && canR && abs(mouseX - rx) < GAL_ARROW * 1.5 && abs(mouseY - cy) < GAL_ARROW * 1.5;
  if (overL || overPageL) galArrowHover = -1;
  if (overR || overPageR) galArrowHover = 1;
  noFill();
  stroke(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2]);
  if (canL) {
    strokeWeight(overL || overPageL ? 2.2 : 1.5);
    line(lx + r * 0.5, cy - r, lx - r * 0.5, cy);
    line(lx - r * 0.5, cy, lx + r * 0.5, cy + r);
  }
  if (canR) {
    strokeWeight(overR || overPageR ? 2.2 : 1.5);
    line(rx - r * 0.5, cy - r, rx + r * 0.5, cy);
    line(rx + r * 0.5, cy, rx - r * 0.5, cy + r);
  }
  noStroke();
}

function videoGet() {
  if (!videoEl) {
    videoEl = document.createElement("video");
    videoEl.src = encodeURI(VIDEO_FILE);
    videoEl.preload = "metadata";
    videoEl.playsInline = true;
    videoEl.addEventListener("ended", () => { videoPause(); videoEl.currentTime = 0; });
    videoEl.addEventListener("error", () => { console.log("영상 파일을 못 찾았어요: " + VIDEO_FILE); });
  }
  return videoEl;
}

function videoToggle() {
  const v = videoGet();
  if (v.paused) {
    if (music && !music.paused) {
      music.pause();
      videoPausedMusic = true;
    }
    const pr = v.play();
    if (pr && pr.catch) pr.catch(() => {});
  } else {
    videoPause();
  }
}

function videoPause() {
  if (videoEl && !videoEl.paused) videoEl.pause();
  if (videoPausedMusic) {
    videoPausedMusic = false;
    if (musicWant) musicPlay();
  }
}

function videoSeek(u) {
  const v = videoGet();
  if (v.duration) v.currentTime = constrain(u, 0, 1) * v.duration;
}

function drawVideo(x, y, w, h, active) {
  const v = videoGet();
  const vw = v.videoWidth || 16, vh = v.videoHeight || 9;
  const mw = w - VIDEO_SIDE * 2, mh = h - VIDEO_PAD * 2;
  const k = min(mw / vw, mh / vh);
  const fw = vw * k, fh = vh * k;
  const fx = x + (w - fw) / 2, fy = y + (h - fh) / 2;
  const ctx = drawingContext;
  if (v.readyState >= 2) {
    ctx.drawImage(v, fx, fy, fw, fh);
  } else {
    noFill();
    stroke(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2]);
    strokeWeight(PANEL_BORDER);
    rect(fx, fy, fw, fh);
  }
  videoHover = active && mouseX > fx && mouseX < fx + fw && mouseY > fy && mouseY < fy + fh;
  const showIcon = v.paused || videoHover;
  if (showIcon) {
    const cx = fx + fw / 2, cy = fy + fh / 2, r = VIDEO_PLAY / 2;
    noStroke();
    fill(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2], v.paused ? 255 : 160);
    if (v.paused) {
      triangle(cx - r * 0.6, cy - r * 0.75, cx - r * 0.6, cy + r * 0.75, cx + r * 0.75, cy);
    } else {
      rect(cx - r * 0.5, cy - r * 0.7, r * 0.35, r * 1.4);
      rect(cx + r * 0.15, cy - r * 0.7, r * 0.35, r * 1.4);
    }
  }
  const by = fy + fh + VIDEO_BAR_GAP;
  const u = v.duration ? v.currentTime / v.duration : 0;
  noStroke();
  fill(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2], 70);
  rect(fx, by - 1, fw, 2);
  fill(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2]);
  rect(fx, by - 1, fw * u, 2);
  if (active && mouseX > fx && mouseX < fx + fw && abs(mouseY - by) < 8) {
    videoBarHover = (mouseX - fx) / fw;
    circle(fx + fw * u, by, 8);
  }
}

function galImg(key, i) {
  const list = galImgs[key];
  if (!list || i < 0 || i >= GALLERIES[key].length) return null;
  if (!list[i]) {
    const im = new Image();
    im.onerror = () => { console.log("사진을 못 찾았어요: " + GALLERIES[key][i]); };
    im.src = encodeURI(GALLERIES[key][i]);
    list[i] = im;
  }
  return list[i].complete && list[i].naturalWidth ? list[i] : null;
}

function galThumb(key, i) {
  const list = galThumbs[key];
  const dir = GAL_THUMBS[key];
  if (!list || !dir) return galImg(key, i);
  if (!list[i]) {
    const im = new Image();
    const f = GALLERIES[key][i].split("/").pop();
    im.onerror = () => { console.log("미리보기를 못 찾았어요: " + dir + f); };
    im.src = encodeURI(dir + f);
    list[i] = im;
  }
  return list[i].complete && list[i].naturalWidth ? list[i] : null;
}

function drawGallery(key, x, y, w, h, active) {
  drawPrice(key, x, y, w, h, active);
  const n = GALLERIES[key].length;
  if (!n) return;
  const center = GAL_CENTER[key];
  if (GAL_THUMBS[key]) {
    const bx = x + w - PANEL_X_EDGE - INDEX_BTN, by = y + PANEL_X_EDGE;
    galIndexBtnHover = active && mouseX > bx - 4 && mouseX < bx + INDEX_BTN + 4 && mouseY > by - 4 && mouseY < by + INDEX_BTN + 4;
    noStroke();
    fill(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2], galIndexBtnHover ? 200 : 255);
    rect(bx, by, INDEX_BTN, INDEX_BTN);
  }
  galImg(key, (galIdx + 1) % n);
  galImg(key, (galIdx - 1 + n) % n);
  const ref = galImg(key, galIdx) || (galPrev >= 0 ? galImg(key, galPrev) : null) || galThumb(key, galIdx);
  if (!ref) return;
  let fw, fh, fx, fy;
  if (center) {
    const mw = w - GAL_CENTER_SIDE * 2, mh = h - GAL_PAD * 2;
    const k = min(mw / ref.width, mh / ref.height);
    fw = ref.width * k;
    fh = ref.height * k;
    fx = x + (w - fw) / 2;
    fy = y + (h - fh) / 2;
  } else {
    fh = h - GAL_PAD * 2;
    fw = fh * ref.width / ref.height;
    fx = x + GAL_LEFT;
    fy = y + GAL_PAD;
  }
  const ctx = drawingContext;
  const e = easeInOut(galT);
  const keep = {};
  const mw = w - GAL_CENTER_SIDE * 2, mh = h - GAL_PAD * 2;
  const clipX = center ? x + GAL_CENTER_SIDE : fx, clipY = center ? y + GAL_PAD : fy;
  const clipW = center ? mw : fw, clipH = center ? mh : fh;
  push();
  ctx.beginPath();
  ctx.rect(clipX, clipY, clipW, clipH);
  ctx.clip();
  const drawAt = (i, off) => {
    const im = galImg(key, i) || galThumb(key, i);
    if (!im) return;
    let bx = fx, by = fy, bw = fw, bh = fh;
    if (center) {
      const k = min(mw / im.width, mh / im.height);
      bw = im.width * k;
      bh = im.height * k;
      bx = x + (w - bw) / 2;
      by = y + (h - bh) / 2;
    }
    const ck = "gal_" + key + "_" + i + (im === galImgs[key][i] ? "" : "_t");
    keep[ck] = true;
    const src = hqSource(ck, im, bw);
    ctx.drawImage(src, bx + off, by, bw, bh);
  };
  if (galT < 1 && galPrev >= 0) {
    drawAt(galPrev, -galDir * clipW * e);
    drawAt(galIdx, galDir * clipW * (1 - e));
  } else {
    drawAt(galIdx, 0);
  }
  pop();
  if (center) {
    fx = clipX;
    fw = clipW;
    fy = clipY;
    fh = clipH;
  }
  for (const ck in hqCache) {
    if (ck.startsWith("gal_" + key + "_") && !keep[ck]) delete hqCache[ck];
  }
  if (n < 2) return;
  const cy = fy + fh / 2;
  const lx = fx - GAL_ARROW_GAP, rx = fx + fw + GAL_ARROW_GAP;
  const r = GAL_ARROW / 2;
  const overL = active && abs(mouseX - lx) < GAL_ARROW && abs(mouseY - cy) < GAL_ARROW * 1.5;
  const overR = active && abs(mouseX - rx) < GAL_ARROW && abs(mouseY - cy) < GAL_ARROW * 1.5;
  if (overL) galArrowHover = -1;
  if (overR) galArrowHover = 1;
  noFill();
  stroke(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2]);
  strokeWeight(overL ? 2.2 : 1.5);
  line(lx + r * 0.5, cy - r, lx - r * 0.5, cy);
  line(lx - r * 0.5, cy, lx + r * 0.5, cy + r);
  strokeWeight(overR ? 2.2 : 1.5);
  line(rx - r * 0.5, cy - r, rx + r * 0.5, cy);
  line(rx + r * 0.5, cy, rx - r * 0.5, cy + r);
  noStroke();
}

function drawIndex(key, px, py, pw, ph, active) {
  const ctx = drawingContext;
  const v = easeInOut(indexV);
  const iw = pw * INDEX_W, ih = ph * INDEX_H;
  const s2 = 0.96 + 0.04 * v;
  const w = iw * s2, h = ih * s2;
  const x = px + (pw - w) / 2, y = py + (ph - h) / 2;
  indexBox = { x, y, w, h };
  const n = GALLERIES[key].length;
  for (let i = 0; i < n; i++) galThumb(key, i);
  push();
  ctx.globalAlpha = v;
  softShadow([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], null, 0.18 * v, 30);
  fill(255);
  stroke(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2]);
  strokeWeight(PANEL_BORDER);
  rect(x, y, w, h);
  const tw = (w - INDEX_PAD * 2 - INDEX_GAP * (INDEX_COLS - 1)) / INDEX_COLS;
  let ref = null, mixed = false;
  for (let i = 0; i < n; i++) {
    const t = galThumb(key, i);
    if (!t) continue;
    if (!ref) ref = t;
    else if (abs(t.width / t.height - ref.width / ref.height) > 0.01) mixed = true;
  }
  const th = mixed ? tw : ref ? tw * ref.height / ref.width : tw * 0.667;
  const rows = ceil(n / INDEX_COLS);
  const contentH = rows * th + (rows - 1) * INDEX_GAP;
  const viewY = y + INDEX_PAD, viewH = h - INDEX_PAD * 2;
  const maxScroll = max(0, contentH - viewH);
  indexScrollTarget = constrain(indexScrollTarget, 0, maxScroll);
  indexScroll = lerp(indexScroll, indexScrollTarget, 0.2);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x + 1, viewY, w - 2, viewH);
  ctx.clip();
  const inView = active && mouseX > x && mouseX < x + w && mouseY > viewY && mouseY < viewY + viewH;
  for (let i = 0; i < n; i++) {
    const tx = x + INDEX_PAD + (i % INDEX_COLS) * (tw + INDEX_GAP);
    const ty = viewY + floor(i / INDEX_COLS) * (th + INDEX_GAP) - indexScroll;
    if (ty > viewY + viewH || ty + th < viewY) continue;
    const im = galThumb(key, i);
    if (im) {
      const k = min(tw / im.width, th / im.height);
      const iw2 = im.width * k, ih2 = im.height * k;
      ctx.drawImage(hqSource("thumb_" + key + "_" + i, im, iw2), tx + (tw - iw2) / 2, ty + (th - ih2) / 2, iw2, ih2);
    }
    const over = inView && mouseX > tx && mouseX < tx + tw && mouseY > ty && mouseY < ty + th;
    if (over) indexThumbHover = i;
    if (over || i === galIdx) {
      noFill();
      stroke(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2]);
      strokeWeight(over ? 2.5 : 1.5);
      rect(tx, ty, tw, th);
    }
  }
  ctx.restore();
  if (maxScroll > 0) {
    const bh = viewH * viewH / contentH;
    const by = viewY + (viewH - bh) * (indexScroll / maxScroll);
    noStroke();
    fill(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2]);
    rect(x + w - INDEX_PAD / 2 - 1.5, by, 3, bh);
  }
  const cx = x + PANEL_X_EDGE + PANEL_X_SIZE / 2, cy = y + PANEL_X_EDGE + PANEL_X_SIZE / 2;
  indexXHover = active && abs(mouseX - cx) < PANEL_X_SIZE && abs(mouseY - cy) < PANEL_X_SIZE;
  const r = PANEL_X_SIZE / 2;
  stroke(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2]);
  strokeWeight(indexXHover ? 2.2 : 1.5);
  line(cx - r, cy - r, cx + r, cy + r);
  line(cx + r, cy - r, cx - r, cy + r);
  noStroke();
  pop();
}

function drawDecodeMenu(x, y, w, h, active, dt) {
  noStroke();
  fill(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2]);
  const step = floor(millis() / LABEL_FLICKER_MS);
  const drawSet = (dots, x0, y0, sc, v) => {
    for (const d of dots) {
      const cx = x0 + d.x * sc, cy = y0 + d.y * sc;
      let tx = 0, ty = 0;
      const md = dist(mouseX, mouseY, cx, cy);
      if (active && md < DECODE_REPEL_RADIUS && md > 0.001) {
        const push = DECODE_REPEL_DIST * (1 - md / DECODE_REPEL_RADIUS);
        tx = (cx - mouseX) / md * push;
        ty = (cy - mouseY) / md * push;
      }
      d.ox = lerp(d.ox || 0, tx, REPEL_SMOOTH);
      d.oy = lerp(d.oy || 0, ty, REPEL_SMOOTH);
      if (flickerOn(d, v, step)) circle(cx + d.ox, cy + d.oy, d.r * 2 * sc);
    }
  };
  decodeWords.forEach((dw, i) => {
    if (!dw) return;
    const th = h * DECODE_WORD_H;
    const sc = th / dw.img.height;
    const tw = dw.img.width * sc;
    const cyw = y + h * DECODE_WORD_Y[i];
    const x0 = x + w / 2 - tw / 2;
    const y0 = cyw - th / 2;
    const nw = decodeNums[i];
    let nsc = sc, ntw = 0, nth = 0;
    if (nw) {
      nsc = min(sc, w * DECODE_NUM_FIT / nw.w);
      ntw = nw.w * nsc;
      nth = nw.h * nsc;
    }
    const hw = max(tw, ntw) / 2, hh = max(th, nth) / 2;
    const over = active && mouseX > x + w / 2 - hw && mouseX < x + w / 2 + hw && mouseY > cyw - hh && mouseY < cyw + hh;
    if (over) decodeHover = dw.page;
    const nv = decodeNumV[i] || 0, lv = decodeLetV[i] || 0;
    const open = panelOpen && panelPage === "decode";
    decodeNumV[i] = open && !over ? min(1, nv + dt / LABEL_BUILD_TIME) : max(0, nv - dt / LABEL_OUT_TIME);
    decodeLetV[i] = open && over ? min(1, lv + dt / LABEL_BUILD_TIME) : max(0, lv - dt / LABEL_OUT_TIME);
    if (decodeLetV[i] > 0) drawSet(dw.dots, x0, y0, sc, decodeLetV[i]);
    if (nw && decodeNumV[i] > 0) drawSet(nw.dots, x + w / 2 - ntw / 2, cyw - nth / 2, nsc, decodeNumV[i]);
  });
}

function decodeChartRows() {
  return ceil(DECODE_CHART_LETTERS.length / DECODE_CHART_COLS);
}

function decodeCode(i) {
  return "" + (floor(i / 9) + 1) + (floor((i % 9) / 3) + 1) + (i % 3 + 1);
}

function glyphWord(str, x0, y0, sz) {
  const out = [];
  let cx = x0;
  for (const ch of str) {
    const g = DOT_GLYPHS[ch];
    if (!g) {
      cx += 3 * sz;
      continue;
    }
    let gw = 0;
    for (const p of g) {
      out.push({ x: cx + p[0] * sz, y: y0 + p[1] * sz, u: Math.random(), s: Math.random() * 1000 });
      gw = max(gw, p[0]);
    }
    cx += (gw + DECODE_CHART_GAP) * sz;
  }
  return { dots: out, w: cx - x0 - DECODE_CHART_GAP * sz };
}

function buildDecodeChart() {
  const rows = decodeChartRows();
  const per = rows;
  const letterW = max(6 + DECODE_CHART_GAP, glyphWord("LETTER", 0, 0, DECODE_CHART_HEAD).w + 3);
  const codeW = glyphWord("333", 0, 0, 1).w;
  const cellW = letterW + 4 + codeW;
  const groupGap = 7;
  const totalW = cellW * DECODE_CHART_COLS + groupGap * (DECODE_CHART_COLS - 1);
  const head = [];
  const lines = [];
  const rowDots = [];
  for (let r = 0; r < rows; r++) rowDots.push([]);
  for (let c = 0; c < DECODE_CHART_COLS; c++) {
    const gx = c * (cellW + groupGap);
    lines.push({ x: gx, w: cellW });
    const hs = DECODE_CHART_HEAD;
    head.push(...glyphWord("LETTER", gx, 0, hs).dots);
    head.push(...glyphWord("CODE", gx + letterW + 4, 0, hs).dots);
    for (let r = 0; r < per; r++) {
      const i = c * per + r;
      if (i >= DECODE_CHART_LETTERS.length) continue;
      rowDots[r].push(...glyphWord(DECODE_CHART_LETTERS[i], gx, 0, 1).dots);
      rowDots[r].push(...glyphWord(decodeCode(i), gx + letterW + 4, 0, 1).dots);
    }
  }
  return { head, rowDots, lines, totalW };
}

function drawDecodeChart(x, y, w, h, dt) {
  if (!decodeChart) decodeChart = buildDecodeChart();
  const C = decodeChart;
  decodeChartScroll = lerp(decodeChartScroll, decodeChartTarget, DECODE_CHART_EASE);
  if (abs(decodeChartScroll - decodeChartTarget) < 0.001) decodeChartScroll = decodeChartTarget;
  const rows = C.rowDots.length;
  const rowH = h * 0.8 / (DECODE_CHART_SHOW + 2 + DECODE_CHART_HEAD * 1.6);
  const u = min(rowH * DECODE_CHART_GLYPH / 7, w * 0.82 / C.totalW);
  const gw = C.totalW * u;
  const x0 = x + w / 2 - gw / 2;
  const headH = 7 * u * DECODE_CHART_HEAD;
  const blockH = headH + rowH * 0.6 + rowH * (DECODE_CHART_SHOW + 2);
  const headY = y + h / 2 - blockH / 2;
  const lineY0 = headY + headH + rowH * 0.3;
  const rowsTop = lineY0 + rowH;
  const step = floor(millis() / LABEL_FLICKER_MS);
  const v = decodeChartV;
  const dr = DECODE_CHART_DOT * u;
  const ctx = drawingContext;

  noStroke();
  fill(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2]);
  for (const d of C.head) if (flickerOn(d, v, step)) circle(x0 + d.x * u, headY + d.y * u, dr * 2 * DECODE_CHART_HEAD);
  stroke(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2], DECODE_CHART_LINE_ALPHA * v);
  strokeWeight(1);
  for (const L of C.lines) line(x0 + L.x * u, lineY0, x0 + (L.x + L.w) * u, lineY0);

  ctx.save();
  ctx.beginPath();
  ctx.rect(x, lineY0 + 1, w, rowH * (DECODE_CHART_SHOW + 2) - 1);
  ctx.clip();
  for (let r = 0; r < rows; r++) {
    const rel = r - decodeChartScroll;
    const far = rel < 0 ? -rel : max(0, rel - (DECODE_CHART_SHOW - 1));
    if (far >= 2) continue;
    const a = far <= 1 ? lerp(1, DECODE_CHART_FADE, far) : DECODE_CHART_FADE * (2 - far);
    const top = rowsTop + rel * rowH;
    const gy = top + rowH / 2 - 3.5 * u;
    noStroke();
    fill(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2], 255 * a);
    for (const d of C.rowDots[r]) if (flickerOn(d, v, step)) circle(x0 + d.x * u, gy + d.y * u, dr * 2);
    stroke(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2], DECODE_CHART_LINE_ALPHA * a * v);
    strokeWeight(1);
    for (const L of C.lines) line(x0 + L.x * u, top + rowH, x0 + (L.x + L.w) * u, top + rowH);
  }
  ctx.restore();
}

function mousePressed() {
  const mb = panelOpen ? null : overMusicBtn();
  if (mb) {
    mb.act();
    return;
  }
  startMic();
  if (music && musicWant && music.paused) musicPlay();
  if (panelOpen && indexOpen) {
    if (indexThumbHover >= 0) {
      galIdx = indexThumbHover;
      galPrev = -1;
      galT = 1;
      indexOpen = false;
    } else if (indexXHover || !indexBox || mouseX < indexBox.x || mouseX > indexBox.x + indexBox.w || mouseY < indexBox.y || mouseY > indexBox.y + indexBox.h) {
      indexOpen = false;
    }
    return;
  }
  if (panelOpen) {
    if (panelBackHover) {
      subOpen = false;
    } else if (panelXHover) {
      panelOpen = false;
      panelPage = null;
    } else if (subOpen) {
      if (videoBarHover !== null) videoSeek(videoBarHover);
      else if (videoHover) videoToggle();
      else if (galArrowHover) galGo(galArrowHover);
      else if (galIndexBtnHover) {
        indexOpen = true;
        indexScroll = indexScrollTarget = 0;
      }
      else if (galBuyHover) savedStart = millis();
    } else if (decodeHover) {
      subPage = decodeHover;
      subOpen = true;
    } else if (gridHoverPage) {
      subPage = gridHoverPage;
      subOpen = true;
      galIdx = 0;
      galPrev = -1;
      galT = 1;
      bookIdx = 0;
      bookFrom = 0;
      bookT = 1;
    }
    return;
  }
  if (overLogo()) {
    playLogoSound();
    return;
  }
  if (playerModel && cdHoverIdx >= 0 && CD_ITEMS[cdHoverIdx].type === "player") {
    playerDrag = true;
    return;
  }
  if (cdHoverIdx >= 0 && CD_ITEMS[cdHoverIdx].page) {
    panelPage = CD_ITEMS[cdHoverIdx].page;
    panelOpen = true;
    return;
  }
  if (cdHoverIdx < 0) ripples.push({ x: mouseX, y: mouseY, t: millis() });
}

function drawRipples() {
  const now = millis();
  ripples = ripples.filter((r) => now - r.t < max(RIPPLE_GROW, RIPPLE_FADE));
  push();
  noFill();
  strokeWeight(RIPPLE_WEIGHT);
  for (const r of ripples) {
    const t = now - r.t;
    const g = 1 - Math.pow(1 - min(1, t / RIPPLE_GROW), 3);
    const a = 1 - min(1, t / RIPPLE_FADE);
    stroke(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2], 255 * RIPPLE_ALPHA * a * a);
    for (let k = 1; k <= RIPPLE_LINES; k++) {
      circle(r.x, r.y, RIPPLE_SIZE * 2 * g * k / RIPPLE_LINES);
    }
  }
  pop();
}

function mouseDragged() {
  if (!playerDrag) return;
  playerRotY += (mouseX - pmouseX) * PLAYER_DRAG_SPEED;
  playerRotX += (mouseY - pmouseY) * PLAYER_DRAG_SPEED;
  return false;
}

function mouseReleased() {
  if (!playerDrag) return;
  playerDrag = false;
  const tau = Math.PI * 2;
  playerRotX = ((playerRotX % tau) + tau * 1.5) % tau - Math.PI;
  playerRotY = ((playerRotY % tau) + tau * 1.5) % tau - Math.PI;
}

function keyPressed() {
  startMic();
  if (music && musicWant && music.paused) musicPlay();
  if (keyCode === ESCAPE && indexOpen) {
    indexOpen = false;
    return;
  }
  if (subOpen && !indexOpen && GALLERIES[subPage] && keyCode === LEFT_ARROW) galGo(-1);
  if (subOpen && !indexOpen && GALLERIES[subPage] && keyCode === RIGHT_ARROW) galGo(1);
  if (subOpen && subPage === "prints" && keyCode === LEFT_ARROW) bookGo(-1);
  if (subOpen && subPage === "prints" && keyCode === RIGHT_ARROW) bookGo(1);
  if (keyCode === ESCAPE && subOpen) {
    subOpen = false;
  } else if (keyCode === ESCAPE && panelOpen) {
    panelOpen = false;
    panelPage = null;
  }
}

function drawCopyright() {
  const n = CD_ITEMS.length;
  const v = easeInOut(constrain(cdScroll - (n - 2), 0, 1));
  if (v <= 0.001) return;
  noStroke();
  fill(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2], 255 * v);
  textFont("Helvetica");
  textSize(COPYRIGHT_SIZE);
  textAlign(CENTER, BOTTOM);
  text(COPYRIGHT_TEXT, width / 2, height - COPYRIGHT_BOTTOM + (1 - v) * COPYRIGHT_RISE);
}

function drawCD() {
  cdHoverIdx = -1;
  if (!cdCover) return;
  const n = CD_ITEMS.length;
  if (millis() - lastWheel > CD_SNAP_DELAY) cdScrollTarget = round(cdScrollTarget);
  cdScroll = lerp(cdScroll, cdScrollTarget, CD_SCROLL_EASE);
  if (abs(cdScroll - cdScrollTarget) < 0.001) cdScroll = cdScrollTarget;

  const order = [];
  for (let i = 0; i < n; i++) order.push(i);
  order.sort((a, b) => abs(b - cdScroll) - abs(a - cdScroll));
  for (const i of order) drawOneCD(i, i - cdScroll);
}

function drawOneCD(i, rel) {
  const disc = cdDiscs[i];
  if (!disc) return;
  const far = min(abs(rel), 1);
  const scl = lerp(1, CD_FAR_SCALE, far);
  const alpha = lerp(1, CD_FAR_ALPHA, far) * constrain(2 - abs(rel), 0, 1) * constrain(cdScroll + 1, 0, 1);
  if (alpha <= 0.001) return;

  const S0 = min(width, height) * CD_SIZE;
  const SW0 = S0 * cdCover.width / cdCover.height;
  const D0 = S0 * CD_DISC_SIZE;
  const S = S0 * scl, SW = SW0 * scl, D = D0 * scl;
  const cy = height * CD_Y + rel * height * CD_GAP;

  const open = cdOpen[i];
  if (CD_ITEMS[i].type === "case") {
    drawCaseCD(i, rel, far, alpha, S, SW, D, S0, SW0, D0, cy, disc);
    return;
  }
  if (CD_ITEMS[i].type === "player") {
    drawPlayerItem(i, rel, far, alpha, S, S0, cy, disc);
    return;
  }
  const coverX = width / 2 - open * S * CD_COVER_SHIFT;
  const discX = coverX + open * S * CD_DISC_OUT;

  let target = 0;
  if (abs(rel) < 0.2 && !panelOpen) {
    const overCover = abs(mouseX - coverX) < SW / 2 && abs(mouseY - cy) < S / 2;
    const overDisc = dist(mouseX, mouseY, discX, cy) < D / 2;
    if (overCover || overDisc) {
      target = 1;
      cdHoverIdx = i;
    }
  }
  cdOpen[i] = lerp(open, target, CD_EASE);
  if (abs(cdOpen[i] - target) < 0.001) cdOpen[i] = target;
  cdAngle[i] += CD_SPIN * cdOpen[i];

  const ctx = drawingContext;
  const k = S * SHADOW_SKEW;
  const lift = S * SHADOW_LIFT;
  const sb = 1 + far * 1.5;
  softShadow([
    [coverX - SW / 2, cy + S / 2],
    [coverX + SW / 2, cy + S / 2],
    [coverX + SW / 2 - k, cy - S / 2 - lift],
    [coverX - SW / 2 - k, cy - S / 2 - lift],
  ], null, SHADOW_ALPHA * alpha, S * SHADOW_BLUR * sb);
  softShadow(null, [coverX - S * 0.02, cy + S / 2, S * 0.5, S * 0.02], SHADOW_GROUND_ALPHA * alpha, S * 0.03 * sb);
  if (cdOpen[i] > 0.001) {
    softShadow(null, [discX - S * CD_SHADOW_X, cy - S * CD_SHADOW_Y, D / 2, D / 2], CD_SHADOW_ALPHA * cdOpen[i] * alpha, S * CD_SHADOW_BLUR);
  }

  const discSharp = hqSource("disc" + i, disc, D0);
  const discBlur = blurSource("disc" + i, discSharp);
  const coverSharp = hqSource("cover", cdCover, SW0);
  const coverBlur = blurSource("cover", coverSharp);

  ctx.save();
  if (cdOpen[i] > 0.001) {
    push();
    translate(discX, cy);
    rotate(cdAngle[i]);
    layered(ctx, discSharp, discBlur, -D / 2, -D / 2, D, D, alpha, far);
    pop();
  }
  layered(ctx, coverSharp, coverBlur, coverX - SW / 2, cy - S / 2, SW, S, alpha, far);
  ctx.restore();

  drawLabel(i, target, discX + D / 2 + S * LABEL_GAP, cy, S, alpha);
}

function drawLabel(i, target, x0, cy, S, alpha) {
  const img = labelImgs[i];
  const dots = labelDots[i];
  if (!img || !dots) return;
  const now = millis();
  const dt = min(100, now - (lastFrameMs || now));
  if (target) labelV[i] = min(1, labelV[i] + dt / LABEL_BUILD_TIME);
  else labelV[i] = max(0, labelV[i] - dt / LABEL_OUT_TIME);
  const v = labelV[i];
  if (v <= 0) return;
  const h = S * LABEL_HEIGHT;
  const sc = h / img.height;
  const y0 = cy - h / 2;
  const step = floor(now / LABEL_FLICKER_MS);
  noStroke();
  fill(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2], 255 * alpha);
  for (const d of dots) {
    const th = d.u * (1 - LABEL_SPARK) + LABEL_SPARK;
    let on;
    if (v >= th) on = true;
    else if (v >= th - LABEL_SPARK) on = dotRand(d.s + step * 7.13) < 0.5;
    else on = false;
    if (on) circle(x0 + d.x * sc, y0 + d.y * sc, d.r * 2 * sc);
  }
}

function dotRand(n) {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function drawCaseCD(i, rel, far, alpha, S, SW, D, S0, SW0, D0, cy, disc) {
  if (!caseTray) return;
  const ctx = drawingContext;
  const pd = pixelDensity();
  const aspect = caseTray.width / caseTray.height;
  const H = S, CW = S * aspect;
  const H0 = S0, CW0 = S0 * aspect;
  const p = cdOpen[i];
  const left = width / 2 - CW / 2 + p * CW * CASE_SHIFT;
  const top = cy - H / 2;
  const hubX = left + CW * CASE_HUB_X;
  const hubY = top + H * CASE_HUB_Y;

  let target = 0;
  if (abs(rel) < 0.2 && !panelOpen) {
    const reachL = left - CW * max(0, -Math.cos(radians(CASE_ANGLE) * p));
    if (mouseX > min(reachL, left) && mouseX < left + CW && abs(mouseY - cy) < H / 2) {
      target = 1;
      cdHoverIdx = i;
    }
  }
  cdOpen[i] = lerp(p, target, CD_EASE);
  if (abs(cdOpen[i] - target) < 0.001) cdOpen[i] = target;

  const ang = radians(CASE_ANGLE) * p;
  const cosA = Math.cos(ang), sinA = Math.sin(ang);
  const q = easeInOut(constrain((p - 0.55) / 0.45, 0, 1));
  cdAngle[i] += CD_SPIN * q;

  const k = H * SHADOW_SKEW;
  const lift = H * SHADOW_LIFT;
  const sb = 1 + far * 1.5;
  softShadow([
    [left, cy + H / 2],
    [left + CW, cy + H / 2],
    [left + CW - k, top - lift],
    [left - k, top - lift],
  ], null, SHADOW_ALPHA * alpha, H * SHADOW_BLUR * sb);
  softShadow(null, [left + CW / 2 - H * 0.02, cy + H / 2, CW * 0.5, H * 0.02], SHADOW_GROUND_ALPHA * alpha, H * 0.03 * sb);

  const traySharp = hqSource("tray", caseTray, CW0);
  const trayBlur = blurSource("tray", traySharp);
  const DD0 = H0 * CASE_DISC_SIZE * (1 + CASE_POP);
  const discSharp = hqSource("disc" + i, disc, DD0);
  const discBlur = blurSource("disc" + i, discSharp);
  const lidFront = caseLid(false, CW0, H0);
  const lidBack = caseLid(true, CW0, H0);
  const lidBlur = blurSource("lidfront", lidFront);

  ctx.save();
  layered(ctx, traySharp, trayBlur, left, top, CW, H, alpha, far);

  const DD = H * CASE_DISC_SIZE * (1 + CASE_POP * q);
  const dy = -H * CASE_POP_LIFT * q;
  if (q > 0.001) softShadow(null, [hubX - H * CD_SHADOW_X, hubY + dy - H * CD_SHADOW_Y + H * 0.02, DD / 2, DD / 2], 0.25 * q * alpha, H * CD_SHADOW_BLUR * (1 + q));
  push();
  translate(hubX, hubY + dy);
  rotate(cdAngle[i]);
  layered(ctx, discSharp, discBlur, -DD / 2, -DD / 2, DD, DD, alpha, far);
  pop();

  if (p > 0.001) {
    const front = cosA >= 0;
    const seeThrough = !front && CASE_LOGO_ONLY && !caseInside;
    const src = (front || seeThrough) ? lidFront : lidBack;
    const N = CASE_STRIPS;
    ctx.globalAlpha = alpha;
    for (let s2 = 0; s2 < N; s2++) {
      const u0 = s2 / N, u1 = (s2 + 1) / N;
      const xa = Math.round((left + u0 * CW * cosA) * pd) / pd;
      const xb = Math.round((left + u1 * CW * cosA) * pd) / pd;
      const sx = min(xa, xb), w = abs(xb - xa);
      if (w <= 0) continue;
      const um = (u0 + u1) / 2;
      const h = H * (1 + CASE_PERSP * sinA * um);
      const sw = src.width / N;
      const srcX = (front || seeThrough) ? u0 * src.width : (1 - u1) * src.width;
      ctx.drawImage(src, srcX, 0, sw, src.height, sx, cy - h / 2, w, h);
    }
    const shade = CASE_SHADE * sinA * (front ? 1 : 0.5);
    if (shade > 0.001) {
      const fx = left + CW * cosA;
      const fh = H * (1 + CASE_PERSP * sinA);
      ctx.fillStyle = "rgba(0,0,0," + (shade * 0.5) + ")";
      ctx.beginPath();
      ctx.moveTo(left, top);
      ctx.lineTo(fx, cy - fh / 2);
      ctx.lineTo(fx, cy + fh / 2);
      ctx.lineTo(left, top + H);
      ctx.closePath();
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  } else {
    layered(ctx, lidFront, lidBlur, left, top, CW, H, alpha, far);
  }
  ctx.restore();

  drawLabel(i, target, left + CW + H * LABEL_GAP, cy, H, alpha);
}

function drawPlayerItem(i, rel, far, alpha, S, S0, cy, img) {
  const ctx = drawingContext;
  const pd = pixelDensity();
  const bh = S * PLAYER_SIZE, bw = bh * img.width / img.height;
  const h0 = S0 * PLAYER_SIZE, w0 = h0 * img.width / img.height;
  const bx = width / 2 - bw / 2, by = cy - bh / 2;
  const sharp = hqSource("player" + i, img, w0 * (1 + PLAYER_POP));
  const blurred = blurSource("player" + i, sharp);
  const sb = 1 + far * 1.5;

  let target = 0;
  if (playerDrag || (abs(rel) < 0.2 && !panelOpen && mouseX > bx && mouseX < bx + bw && mouseY > by && mouseY < by + bh)) {
    target = 1;
    cdHoverIdx = i;
  }
  cdOpen[i] = lerp(cdOpen[i], target, CD_EASE);
  if (abs(cdOpen[i] - target) < 0.001) cdOpen[i] = target;
  const p = easeInOut(cdOpen[i]);

  const scl = 1 + PLAYER_POP * p;
  const w = bw * scl, h = bh * scl;
  const x = width / 2 - w / 2, y = cy - h / 2 - bh * PLAYER_POP_LIFT * p;

  if (playerModel) {
    if (!playerDrag && PLAYER_RETURN > 0) {
      playerRotX = lerp(playerRotX, 0, PLAYER_RETURN);
      playerRotY = lerp(playerRotY, 0, PLAYER_RETURN);
    }
    const side = h * 2 * playerModel.r / Math.cos(PLAYER_MODEL_FOV * Math.PI / 360);
    const mcy = cy - bh * PLAYER_POP_LIFT * p;
    const cv = renderPlayerModel(playerModel, side * pd, playerRotX, playerRotY);
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0," + (PLAYER_SHADOW_ALPHA * alpha * (1 + 0.4 * p)) + ")";
    ctx.shadowBlur = h * PLAYER_SHADOW_BLUR * sb * (1 + 0.6 * p) * pd;
    ctx.shadowOffsetX = -h * PLAYER_SHADOW_X * (1 + p) * pd;
    ctx.shadowOffsetY = -h * PLAYER_SHADOW_Y * pd + h * PLAYER_POP_LIFT * p * pd;
    ctx.globalAlpha = alpha;
    if (far > 0.001) ctx.filter = "blur(" + (far * CD_BLUR * 0.4) + "px)";
    ctx.drawImage(cv, width / 2 - side / 2, mcy - side / 2, side, side);
    ctx.restore();
    drawLabel(i, target, bx + bw + S * LABEL_GAP, cy, S, alpha);
    return;
  }

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0," + (PLAYER_SHADOW_ALPHA * alpha * (1 + 0.4 * p)) + ")";
  ctx.shadowBlur = h * PLAYER_SHADOW_BLUR * sb * (1 + 0.6 * p) * pd;
  ctx.shadowOffsetX = -h * PLAYER_SHADOW_X * (1 + p) * pd;
  ctx.shadowOffsetY = -h * PLAYER_SHADOW_Y * pd + h * PLAYER_POP_LIFT * p * pd;
  ctx.globalAlpha = alpha;
  ctx.drawImage(far > 0.001 ? blurred : sharp, x, y, w, h);
  ctx.restore();

  if (far > 0.001) {
    ctx.save();
    ctx.globalAlpha = alpha * (1 - far);
    ctx.drawImage(sharp, x, y, w, h);
    ctx.restore();
  }

  const now = millis();
  const prevA = screenA[i] || 0;
  if (target) {
    if (screenStart[i] == null) screenStart[i] = now;
    screenA[i] = screenPowerOn(now - screenStart[i]);
  } else {
    screenStart[i] = null;
    const dtm = min(100, now - (lastFrameMs || now));
    screenA[i] = max(0, prevA - dtm / SCREEN_OFF_TIME);
  }
  if (screenA[i] > 0.01 && playerOnImg) {
    const onSharp = hqSource("player_on" + i, playerOnImg, w0 * (1 + PLAYER_POP));
    ctx.save();
    ctx.globalAlpha = screenA[i] * alpha * (1 - far);
    ctx.drawImage(onSharp, x, y, w, h);
    ctx.restore();
  }

  drawLabel(i, target, bx + bw + S * LABEL_GAP, cy, S, alpha);
}

function initPlayerModel(buf) {
  const dv = new DataView(buf);
  const n = dv.getUint32(80, true);
  const pos = new Float32Array(n * 9);
  for (let f = 0; f < n; f++) {
    const o = 84 + f * 50 + 12;
    for (let k = 0; k < 9; k++) pos[f * 9 + k] = dv.getFloat32(o + k * 4, true);
  }
  const mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity];
  for (let k = 0; k < pos.length; k++) {
    const a = k % 3;
    if (pos[k] < mn[a]) mn[a] = pos[k];
    if (pos[k] > mx[a]) mx[a] = pos[k];
  }
  const c = [(mn[0] + mx[0]) / 2, (mn[1] + mx[1]) / 2, (mn[2] + mx[2]) / 2];
  const hgt = mx[2] - mn[2];
  const verts = new Float32Array(n * 9);
  for (let k = 0; k < n * 3; k++) {
    const x = (pos[k * 3] - c[0]) / hgt, y = (pos[k * 3 + 1] - c[1]) / hgt, z = (pos[k * 3 + 2] - c[2]) / hgt;
    verts[k * 3] = x;
    verts[k * 3 + 1] = z;
    verts[k * 3 + 2] = PLAYER_MODEL_FRONT * y;
  }
  const fn = new Float32Array(n * 3);
  for (let f = 0; f < n; f++) {
    const o = f * 9;
    const ux = verts[o + 3] - verts[o], uy = verts[o + 4] - verts[o + 1], uz = verts[o + 5] - verts[o + 2];
    const vx = verts[o + 6] - verts[o], vy = verts[o + 7] - verts[o + 1], vz = verts[o + 8] - verts[o + 2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz) || 1;
    fn[f * 3] = nx / l;
    fn[f * 3 + 1] = ny / l;
    fn[f * 3 + 2] = nz / l;
  }
  const map = new Map();
  const keyOf = (k) => Math.round(verts[k * 3] * 1e5) + "," + Math.round(verts[k * 3 + 1] * 1e5) + "," + Math.round(verts[k * 3 + 2] * 1e5);
  const keys = new Array(n * 3);
  for (let k = 0; k < n * 3; k++) {
    const key = keyOf(k);
    keys[k] = key;
    let list = map.get(key);
    if (!list) { list = []; map.set(key, list); }
    list.push((k / 3) | 0);
  }
  const crease = Math.cos(PLAYER_MODEL_CREASE * Math.PI / 180);
  const norms = new Float32Array(n * 9);
  for (let k = 0; k < n * 3; k++) {
    const f = (k / 3) | 0;
    let sx = 0, sy = 0, sz = 0;
    for (const g of map.get(keys[k])) {
      const d = fn[f * 3] * fn[g * 3] + fn[f * 3 + 1] * fn[g * 3 + 1] + fn[f * 3 + 2] * fn[g * 3 + 2];
      if (d >= crease) { sx += fn[g * 3]; sy += fn[g * 3 + 1]; sz += fn[g * 3 + 2]; }
    }
    const l = Math.hypot(sx, sy, sz) || 1;
    norms[k * 3] = sx / l;
    norms[k * 3 + 1] = sy / l;
    norms[k * 3 + 2] = sz / l;
  }
  let r = 0;
  for (let k = 0; k < n * 3; k++) r = Math.max(r, Math.hypot(verts[k * 3], verts[k * 3 + 1], verts[k * 3 + 2]));

  const cv = document.createElement("canvas");
  const gl = cv.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: true, preserveDrawingBuffer: true });
  if (!gl) return null;
  const vs = "attribute vec3 p;attribute vec3 nr;uniform mat4 m;uniform mat4 pr;varying vec3 vn;varying vec3 vp;void main(){vec4 w=m*vec4(p,1.0);vn=mat3(m)*nr;vp=w.xyz;gl_Position=pr*w;}";
  const fs = "precision mediump float;varying vec3 vn;varying vec3 vp;uniform vec3 col;void main(){vec3 n=normalize(vn);if(!gl_FrontFacing)n=-n;vec3 l=normalize(vec3(-0.4,0.6,0.8));vec3 v=normalize(-vp);float d=max(dot(n,l),0.0);float f=max(dot(n,normalize(vec3(0.6,-0.2,0.5))),0.0);float s=pow(max(dot(n,normalize(l+v)),0.0),40.0);vec3 c=col*(0.5+0.45*d+0.15*f)+vec3(0.25*s);gl_FragColor=vec4(min(c,vec3(1.0)),1.0);}";
  const sh = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(prog);
  const pb = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, pb);
  gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW);
  const nb = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, nb);
  gl.bufferData(gl.ARRAY_BUFFER, norms, gl.STATIC_DRAW);
  return { cv, gl, prog, pb, nb, count: n * 3, r, aspect: (mx[0] - mn[0]) / hgt };
}

function renderPlayerModel(M, size, rx, ry) {
  const gl = M.gl;
  const px = max(2, ceil(size));
  if (M.cv.width !== px) { M.cv.width = px; M.cv.height = px; }
  gl.viewport(0, 0, px, px);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.enable(gl.DEPTH_TEST);
  gl.useProgram(M.prog);
  const fov = PLAYER_MODEL_FOV * Math.PI / 180;
  const D = M.r / Math.sin(fov / 2);
  const t = 1 / Math.tan(fov / 2), near = D - M.r * 1.2, far = D + M.r * 1.2;
  const pr = [t, 0, 0, 0, 0, t, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, 2 * far * near / (near - far), 0];
  const cx = Math.cos(rx), sx = Math.sin(rx), cy = Math.cos(ry), sy = Math.sin(ry);
  const m = [cy, sx * sy, -cx * sy, 0, 0, cx, sx, 0, sy, -sx * cy, cx * cy, 0, 0, 0, -D, 1];
  gl.uniformMatrix4fv(gl.getUniformLocation(M.prog, "pr"), false, pr);
  gl.uniformMatrix4fv(gl.getUniformLocation(M.prog, "m"), false, m);
  gl.uniform3f(gl.getUniformLocation(M.prog, "col"), DOT_COLOR[0] / 255, DOT_COLOR[1] / 255, DOT_COLOR[2] / 255);
  const pl = gl.getAttribLocation(M.prog, "p"), nl = gl.getAttribLocation(M.prog, "nr");
  gl.bindBuffer(gl.ARRAY_BUFFER, M.pb);
  gl.enableVertexAttribArray(pl);
  gl.vertexAttribPointer(pl, 3, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, M.nb);
  gl.enableVertexAttribArray(nl);
  gl.vertexAttribPointer(nl, 3, gl.FLOAT, false, 0, 0);
  gl.drawArrays(gl.TRIANGLES, 0, M.count);
  return M.cv;
}

function screenPowerOn(t) {
  const keys = [
    [0, 0], [50, 0], [60, 0.55], [100, 0.5], [110, 0.08], [170, 0.08],
    [180, 0.8], [215, 0.75], [225, 0.25], [290, 0.3], [300, 0.95],
    [335, 0.9], [345, 0.6], [400, 0.65],
  ];
  if (t >= SCREEN_ON_TIME) return 1;
  const last = keys[keys.length - 1];
  if (t >= last[0]) {
    const u = (t - last[0]) / (SCREEN_ON_TIME - last[0]);
    return last[1] + (1 - last[1]) * (1 - Math.pow(1 - u, 3));
  }
  for (let k = 1; k < keys.length; k++) {
    if (t < keys[k][0]) {
      const a = keys[k - 1], b = keys[k];
      const v = a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]);
      return constrain(v + (dotRand(floor(t / 16)) - 0.5) * 0.06, 0, 1);
    }
  }
  return 1;
}

function logoOnly(w) {
  const base = hqSource("cover_lid", cdCover, w);
  const cached = hqCache["cover_logo"];
  if (cached && cached.width === base.width) return cached;
  const c = document.createElement("canvas");
  c.width = base.width;
  c.height = base.height;
  const g = c.getContext("2d");
  g.drawImage(base, 0, 0);
  const data = g.getImageData(0, 0, c.width, c.height);
  const d = data.data;
  for (let k = 0; k < d.length; k += 4) {
    const r = d[k], gg = d[k + 1], b = d[k + 2];
    const sat = max(r, gg, b) - min(r, gg, b);
    const a = constrain((sat - CASE_LOGO_CUT) / 60, 0, 1);
    d[k + 3] = d[k + 3] * a;
  }
  g.putImageData(data, 0, 0);
  hqCache["cover_logo"] = c;
  return c;
}

function caseLid(back, CW, H) {
  const key = back ? "lidback" : "lidfront";
  const pd = pixelDensity();
  const w = max(1, ceil(CW * pd)), h = max(1, ceil(H * pd));
  const cached = hqCache[key];
  if (cached && cached.width === w && cached.height === h && (!back || cached.hasInside === !!caseInside)) return cached;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d");
  g.imageSmoothingEnabled = true;
  g.imageSmoothingQuality = "high";
  g.fillStyle = "rgba(255,255,255," + CASE_PLASTIC_ALPHA + ")";
  g.fillRect(0, 0, w, h);

  const bh = h * CASE_BOOKLET;
  const bw = bh * cdCover.width / cdCover.height;
  const m = (h - bh) / 2;
  const bx = w - bw - m, by = m;
  if (back && caseInside) {
    const src = hqSource("inside", caseInside, bw / pd);
    g.drawImage(src, bx, by, bw, bh);
  } else if (CASE_LOGO_ONLY) {
    g.drawImage(logoOnly(bw / pd), bx, by, bw, bh);
  } else if (back) {
    g.fillStyle = "#f5f5f5";
    g.fillRect(bx, by, bw, bh);
  } else {
    const src = hqSource("cover_lid", cdCover, bw / pd);
    g.drawImage(src, bx, by, bw, bh);
  }

  g.fillStyle = "rgba(255,255,255,0.35)";
  g.fillRect(0, 0, w, h * 0.012);
  g.strokeStyle = "rgba(0,0,0,0.2)";
  g.lineWidth = max(1, pd);
  g.strokeRect(g.lineWidth / 2, g.lineWidth / 2, w - g.lineWidth, h - g.lineWidth);
  g.strokeStyle = "rgba(0,0,0,0.12)";
  g.beginPath();
  g.moveTo(w * 0.035, 0);
  g.lineTo(w * 0.035, h);
  g.stroke();
  c.hasInside = !!caseInside;
  hqCache[key] = c;
  return c;
}

function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function layered(ctx, sharp, blurred, x, y, w, h, alpha, far) {
  if (far > 0.001) {
    ctx.globalAlpha = alpha;
    ctx.drawImage(blurred, x, y, w, h);
    ctx.globalAlpha = alpha * (1 - far);
    ctx.drawImage(sharp, x, y, w, h);
  } else {
    ctx.globalAlpha = alpha;
    ctx.drawImage(sharp, x, y, w, h);
  }
  ctx.globalAlpha = 1;
}

function blurSource(key, src) {
  const cached = hqCache["blur_" + key];
  if (cached && cached.width === src.width) return cached;
  let cur = src;
  let cw = src.width, ch = src.height;
  const minW = max(4, floor(src.width / CD_BLUR));
  while (cw / 2 >= minW) {
    const next = document.createElement("canvas");
    next.width = floor(cw / 2);
    next.height = floor(ch / 2);
    const c = next.getContext("2d");
    c.imageSmoothingEnabled = true;
    c.imageSmoothingQuality = "high";
    c.drawImage(cur, 0, 0, cw, ch, 0, 0, next.width, next.height);
    cur = next;
    cw = next.width;
    ch = next.height;
  }
  while (cw * 2 <= src.width) {
    const next = document.createElement("canvas");
    next.width = cw * 2;
    next.height = ch * 2;
    const c = next.getContext("2d");
    c.imageSmoothingEnabled = true;
    c.imageSmoothingQuality = "high";
    c.drawImage(cur, 0, 0, cw, ch, 0, 0, next.width, next.height);
    cur = next;
    cw = next.width;
    ch = next.height;
  }
  const out = document.createElement("canvas");
  out.width = src.width;
  out.height = src.height;
  const oc = out.getContext("2d");
  oc.imageSmoothingEnabled = true;
  oc.imageSmoothingQuality = "high";
  oc.drawImage(cur, 0, 0, cw, ch, 0, 0, out.width, out.height);
  hqCache["blur_" + key] = out;
  return out;
}

function mouseWheel(event) {
  const ex = event.deltaX || 0, ey = event.deltaY || 0;
  if (!panelOpen && logoOverNow && abs(ex) > abs(ey)) {
    const now = millis();
    const gap = now - logoSwipeLast;
    logoSwipeLast = now;
    if (gap > 150) logoSwipeAcc = 0;
    const fresh = abs(ex) > 8 && abs(ex) > logoSwipeAbs * 1.8;
    logoSwipeAbs = abs(ex);
    if (logoSwipeLock && (gap > 150 || fresh)) {
      logoSwipeLock = false;
      logoSwipeAcc = 0;
    }
    if (logoSwipeLock) return false;
    if (abs(ex) < 3) return false;
    logoSwipeAcc += ex;
    if (abs(logoSwipeAcc) > LOGO_SWIPE_DIST) {
      switchLogo(logoSwipeAcc > 0 ? 1 : -1);
      logoSwipeAcc = 0;
      logoSwipeLock = true;
    }
    return false;
  }
  if (panelOpen && indexOpen) indexScrollTarget += event.delta;
  if (panelOpen && subOpen && subPage === "prints" && abs(ex) > abs(ey)) {
    const now = millis();
    if (now - bookSwipeLast > 150) {
      bookSwipeAcc = 0;
      bookSwipeLock = false;
    }
    bookSwipeLast = now;
    if (!bookSwipeLock) {
      bookSwipeAcc += ex;
      if (abs(bookSwipeAcc) > BOOK_SWIPE) {
        bookGo(bookSwipeAcc > 0 ? 1 : -1);
        bookSwipeAcc = 0;
        bookSwipeLock = true;
      }
    }
    return false;
  }
  if (panelOpen && subOpen && subPage === "decode_sub" && !indexOpen) {
    decodeChartTarget = constrain(decodeChartTarget + event.delta / DECODE_CHART_STEP, 0, decodeChartRows() - DECODE_CHART_SHOW);
  }
  if (panelOpen) return false;
  const n = CD_ITEMS.length;
  cdScrollTarget = constrain(cdScrollTarget + event.delta / CD_SCROLL_STEP, -1, n - 1);
  lastWheel = millis();
  return false;
}

function softShadow(poly, ell, alpha, blur) {
  const ctx = drawingContext;
  const pd = pixelDensity();
  const off = (width + blur * 4) * pd * 2;
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.shadowColor = "rgba(0, 0, 0, " + alpha + ")";
  ctx.shadowBlur = blur * pd;
  ctx.shadowOffsetX = off;
  ctx.shadowOffsetY = 0;
  ctx.fillStyle = "#000";
  ctx.beginPath();
  if (poly) {
    ctx.moveTo(poly[0][0] * pd - off, poly[0][1] * pd);
    for (let i = 1; i < poly.length; i++) ctx.lineTo(poly[i][0] * pd - off, poly[i][1] * pd);
    ctx.closePath();
  } else {
    ctx.ellipse(ell[0] * pd - off, ell[1] * pd, ell[2] * pd, ell[3] * pd, 0, 0, Math.PI * 2);
  }
  ctx.fill();
  ctx.restore();
}

function hqSource(key, img, w) {
  const targetW = max(1, ceil(w * pixelDensity()));
  const cached = hqCache[key];
  if (cached && cached.width === targetW) return cached;
  const targetH = max(1, round(targetW * img.height / img.width));
  let cur = img.canvas || img;
  let cw = img.width, ch = img.height;
  while (cw / 2 >= targetW) {
    const next = document.createElement("canvas");
    next.width = floor(cw / 2);
    next.height = floor(ch / 2);
    const nctx = next.getContext("2d");
    nctx.imageSmoothingEnabled = true;
    nctx.imageSmoothingQuality = "high";
    nctx.drawImage(cur, 0, 0, cw, ch, 0, 0, next.width, next.height);
    cur = next;
    cw = next.width;
    ch = next.height;
  }
  const out = document.createElement("canvas");
  out.width = targetW;
  out.height = targetH;
  const octx = out.getContext("2d");
  octx.imageSmoothingEnabled = true;
  octx.imageSmoothingQuality = "high";
  octx.drawImage(cur, 0, 0, cw, ch, 0, 0, targetW, targetH);
  hqCache[key] = out;
  return out;
}

function drawLogo() {
  if (!logoImg) return;
  const iv = easeInOut(constrain(cdScroll + 1, 0, 1));
  const w = max(width * LOGO_WIDTH, LOGO_MIN_W) * lerp(LOGO_INTRO_SCALE, 1, iv);
  const sc = w / logoImg.width;
  const x0 = width / 2 - w / 2;
  const y0 = lerp(height / 2 - logoImg.height * sc / 2, LOGO_TOP, iv);
  const lh = logoImg.height * sc;
  logoBox = { x: x0, y: y0, w: w, h: lh };
  const now = millis();
  const pad = LOGO_SWIPE_PAD;
  const over = !panelOpen && mouseX > x0 - pad && mouseX < x0 + w + pad && mouseY > y0 - pad && mouseY < y0 + lh + pad;
  if (over) logoLastAct = now;
  else logoSwipeAcc = 0;
  logoOverNow = over;
  if (logoCur !== 0 && now - logoLastAct > LOGO_IDLE_TIME) {
    logoPrev = logoCur;
    logoCur = 0;
    logoSwitchAt = now;
  }
  const f = constrain((now - logoSwitchAt) / LOGO_SWITCH_FADE, 0, 1);
  const e = easeInOut(f);
  if (logoPrev >= 0 && f < 1) drawOneLogo(logoPrev, x0, y0, w, sc, lh, 1 - e, now);
  drawOneLogo(logoCur, x0, y0, w, sc, lh, logoPrev >= 0 ? e : 1, now);
  drawLogoLabel(x0, y0, w, lh);
}

function switchLogo(d) {
  const n = HOME_LOGOS.length + 1;
  logoPrev = logoCur;
  logoCur = (logoCur + d + n) % n;
  logoSwitchAt = millis();
  logoLastAct = millis();
}

function drawOneLogo(idx, x0, y0, w, sc, lh, a, now) {
  if (a <= 0.001) return;
  if (idx === 0) {
    drawDotLogoMain(x0, y0, w, sc, a);
    return;
  }
  const L = HOME_LOGOS[idx - 1];
  const img = homeLogoImgs[idx - 1];
  if (!img) return;
  const cx = x0 + w / 2, cy = y0 + lh / 2;
  const dw = w * L.size;
  const dh = dw * img.height / img.width;
  if (L.type === "pixel") {
    if (homeSquares[idx - 1] && homeBounds[idx - 1]) drawPixelLogo(homeSquares[idx - 1], homeBounds[idx - 1], cx, cy, dw, 255 * a);
  } else {
    const angle = L.type === "spin" ? now * HOME_SPIN_SPEED : 0;
    drawWarpLogo(idx - 1, img, cx, cy, dw, dh, angle, a);
  }
}

function drawDotLogoMain(x0, y0, w, sc, a) {
  const n = logoDots.length;
  const bv = burstAmount();
  const cycle = n * HOP_STEP + HOP_TIME + HOP_PAUSE;
  const t = millis() % cycle;
  noStroke();
  fill(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2], 255 * a);
  for (let i = 0; i < n; i++) {
    const d = logoDots[i];
    const cx = x0 + d.x * sc, cy = y0 + d.y * sc;
    let tx = 0, ty = 0;
    const md = dist(mouseX, mouseY, cx, cy);
    if (md < REPEL_RADIUS && md > 0.001) {
      const push = REPEL_DIST * (1 - md / REPEL_RADIUS);
      tx = (cx - mouseX) / md * push;
      ty = (cy - mouseY) / md * push;
    }
    d.ox = lerp(d.ox || 0, tx, REPEL_SMOOTH);
    d.oy = lerp(d.oy || 0, ty, REPEL_SMOOTH);
    const lt = (t - i * HOP_STEP) / HOP_TIME;
    let lift = 0;
    if (lt >= 0 && lt < 1) {
      if (lt < 0.25 || lt >= 0.75) lift = 0.5;
      else lift = 1;
    }
    const dy = -lift * d.r * 2 * sc * HOP_HEIGHT;
    const bx = bv > 0 ? (d.bx || 0) * w * bv : 0;
    const by = bv > 0 ? (d.by || 0) * w * bv : 0;
    circle(cx + d.ox + bx, cy + dy + d.oy + by, d.r * 2 * sc);
  }
}

function tintLogo(img) {
  img.loadPixels();
  const c = document.createElement("canvas");
  c.width = img.width;
  c.height = img.height;
  const g = c.getContext("2d");
  const out = g.createImageData(img.width, img.height);
  const px = img.pixels, d = out.data;
  for (let k = 0; k < px.length; k += 4) {
    const lum = (0.299 * px[k] + 0.587 * px[k + 1] + 0.114 * px[k + 2]) / 255;
    const ink = constrain((1 - lum) / 0.55, 0, 1);
    d[k] = DOT_COLOR[0];
    d[k + 1] = DOT_COLOR[1];
    d[k + 2] = DOT_COLOR[2];
    d[k + 3] = px[k + 3] * ink;
  }
  g.putImageData(out, 0, 0);
  return { canvas: c, width: img.width, height: img.height };
}

function orderSquares(squares) {
  if (!squares.length) return squares;
  const avgW = squares.reduce((a, q) => a + q.w, 0) / squares.length;
  squares.sort((a, b) => (a.x + a.w / 2) - (b.x + b.w / 2));
  const colsArr = [];
  for (const q of squares) {
    const cx = q.x + q.w / 2;
    const last = colsArr[colsArr.length - 1];
    if (last && Math.abs(cx - last.cx) < avgW * 0.5) {
      last.items.push(q);
      last.cx = (last.cx * (last.items.length - 1) + cx) / last.items.length;
    } else {
      colsArr.push({ cx, items: [q] });
    }
  }
  const ordered = [];
  for (const c of colsArr) {
    c.items.sort((a, b) => a.y - b.y);
    ordered.push(...c.items);
  }
  return ordered;
}

function squaresBounds(squares, img) {
  if (!squares.length) return { x: 0, y: 0, w: img.width, h: img.height };
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const q of squares) {
    x0 = Math.min(x0, q.x); y0 = Math.min(y0, q.y);
    x1 = Math.max(x1, q.x + q.w); y1 = Math.max(y1, q.y + q.h);
  }
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}

function drawPixelLogo(squares, bounds, cx, cy, lw, alpha) {
  const sc = lw / bounds.w;
  const lh = bounds.h * sc;
  const x0 = cx - lw / 2 - bounds.x * sc, y0 = cy - lh / 2 - bounds.y * sc;
  const n = squares.length;
  const cycle = n * HOP_STEP + HOP_TIME + HOP_PAUSE;
  const t = millis() % cycle;
  noStroke();
  fill(PIXEL_COLOR[0], PIXEL_COLOR[1], PIXEL_COLOR[2], alpha);
  for (let i = 0; i < n; i++) {
    const q = squares[i];
    const qx = x0 + (q.x + q.w / 2) * sc, qy = y0 + (q.y + q.h / 2) * sc;
    let tx = 0, ty = 0;
    const d = dist(mouseX, mouseY, qx, qy);
    if (d < REPEL_RADIUS && d > 0.001) {
      const push = REPEL_DIST * (1 - d / REPEL_RADIUS);
      tx = (qx - mouseX) / d * push;
      ty = (qy - mouseY) / d * push;
    }
    q.ox = lerp(q.ox || 0, tx, REPEL_SMOOTH);
    q.oy = lerp(q.oy || 0, ty, REPEL_SMOOTH);
    const lt = (t - i * HOP_STEP) / HOP_TIME;
    let lift = 0;
    if (lt >= 0 && lt < 1) {
      if (lt < 0.25 || lt >= 0.75) lift = 0.5;
      else lift = 1;
    }
    const dy = -lift * q.h * HOP_HEIGHT;
    rect(x0 + q.x * sc + q.ox, y0 + (q.y + dy) * sc + q.oy, q.w * sc, q.h * sc);
  }
}

function drawWarpLogo(idx, img, cx, cy, dw, dh, angle, a) {
  if (a <= 0.001) return;
  const pd = pixelDensity();
  const N = HOME_WARP_GRID;
  const m = ceil(REPEL_DIST * HOME_WARP) + 2;
  const gw = dw + m * 2, gh = dh + m * 2;
  let g = warpC[idx];
  const cw = ceil(gw * pd), ch = ceil(gh * pd);
  if (!g) {
    g = document.createElement("canvas");
    warpC[idx] = g;
  }
  if (g.width !== cw || g.height !== ch) {
    g.width = cw;
    g.height = ch;
  }
  if (!warpOff[idx]) warpOff[idx] = new Float32Array(N * N * 2);
  const off = warpOff[idx];
  const ax = mouseX - cx, ay = mouseY - cy;
  const ca = Math.cos(-angle), sa = Math.sin(-angle);
  const lx = ax * ca - ay * sa, ly = ax * sa + ay * ca;
  const src = hqSource("homelogo" + idx, img, dw);
  const gc = g.getContext("2d");
  gc.setTransform(1, 0, 0, 1, 0, 0);
  gc.clearRect(0, 0, cw, ch);
  gc.setTransform(pd, 0, 0, pd, 0, 0);
  gc.imageSmoothingEnabled = true;
  gc.imageSmoothingQuality = "high";
  const ov = 1 / pd;
  const tw = dw / N, th = dh / N;
  const sw = src.width / N, sh = src.height / N;
  const strength = REPEL_DIST * HOME_WARP;
  for (let j = 0; j < N; j++) {
    for (let i = 0; i < N; i++) {
      const tx = -dw / 2 + (i + 0.5) * tw, ty = -dh / 2 + (j + 0.5) * th;
      const d = dist(lx, ly, tx, ty);
      let px = 0, py = 0;
      if (d < REPEL_RADIUS && d > 0.001) {
        const push = strength * (1 - d / REPEL_RADIUS);
        px = (tx - lx) / d * push;
        py = (ty - ly) / d * push;
      }
      const k = (j * N + i) * 2;
      off[k] = lerp(off[k], px, REPEL_SMOOTH);
      off[k + 1] = lerp(off[k + 1], py, REPEL_SMOOTH);
      gc.drawImage(src, i * sw, j * sh, sw, sh, m + i * tw + off[k] - ov / 2, m + j * th + off[k + 1] - ov / 2, tw + ov, th + ov);
    }
  }
  const ctx = drawingContext;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.globalAlpha = a;
  ctx.drawImage(g, -gw / 2, -gh / 2, gw, gh);
  ctx.restore();
}

function startMic() {
  if (mic.started) {
    if (mic.ctx && mic.ctx.state === "suspended") mic.ctx.resume();
    return;
  }
  mic.started = true;
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    console.log("이 브라우저에서는 마이크를 쓸 수 없어요");
    return;
  }
  navigator.mediaDevices.getUserMedia({
    audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 2 },
  }).then((stream) => {
    const AC = window.AudioContext || window.webkitAudioContext;
    const ctx = new AC();
    const src = ctx.createMediaStreamSource(stream);
    const track = stream.getAudioTracks()[0];
    const st = track && track.getSettings ? track.getSettings() : {};
    mic.mono = !(st.channelCount >= 2);
    const mk = () => {
      const a = ctx.createAnalyser();
      a.fftSize = 2048;
      a.smoothingTimeConstant = 0.5;
      return a;
    };
    mic.anL = mk();
    if (mic.mono) {
      src.connect(mic.anL);
      mic.anR = mic.anL;
    } else {
      const split = ctx.createChannelSplitter(2);
      src.connect(split);
      mic.anR = mk();
      split.connect(mic.anL, 0);
      split.connect(mic.anR, 1);
    }
    mic.dL = new Uint8Array(mic.anL.frequencyBinCount);
    mic.dR = new Uint8Array(mic.anR.frequencyBinCount);
    mic.ctx = ctx;
    mic.ready = true;
    if (ctx.state === "suspended") ctx.resume();
  }).catch((e) => {
    console.log("마이크를 허용하지 않았거나 찾을 수 없어요: " + e);
  });
}

function drawMicDots() {
  if (!mic.ready) return;
  mic.anL.getByteFrequencyData(mic.dL);
  if (mic.anR !== mic.anL) mic.anR.getByteFrequencyData(mic.dR);
  const dR = mic.anR !== mic.anL ? mic.dR : mic.dL;
  const nyq = mic.ctx.sampleRate / 2;
  const bins = mic.dL.length;
  const cols = max(2, floor(width / BG_DOT_GAP));
  const rows = max(2, floor(height / BG_DOT_GAP));
  const offX = (width - (cols - 1) * BG_DOT_GAP) / 2;
  const baseY = height - (height - (rows - 1) * BG_DOT_GAP) / 2;
  const maxStack = floor(rows * BG_MAX_H);
  const lmin = Math.log(BG_MIN_HZ), lmax = Math.log(BG_MAX_HZ);
  noStroke();
  fill(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2]);
  for (let c = 0; c < cols; c++) {
    const t0 = c / cols, t1 = (c + 1) / cols;
    const f0 = Math.exp(lmin + (lmax - lmin) * t0), f1 = Math.exp(lmin + (lmax - lmin) * t1);
    let b0 = constrain(floor(f0 / nyq * bins), 0, bins - 1);
    let b1 = constrain(max(b0 + 1, ceil(f1 / nyq * bins)), b0 + 1, bins);
    let sl = 0, sr = 0;
    for (let b = b0; b < b1; b++) { sl += mic.dL[b]; sr += dR[b]; }
    const n = b1 - b0;
    const eL = sl / n / 255, eR = sr / n / 255;
    const bal = (eR - eL) / (eR + eL + 0.0001);
    bgBal[c] = lerp(bgBal[c] || 0, bal, 0.3);
    const xn = (offX + c * BG_DOT_GAP) / width * 2 - 1;
    const wgt = constrain(1 + bgBal[c] * xn * BG_PAN, 0, 2);
    const lev = (eL + eR) / 2;
    const v = min(1, Math.pow(max(0, (lev - BG_NOISE) / (1 - BG_NOISE)), 1.4) * BG_GAIN * wgt);
    const prev = bgRows[c] || 0;
    bgRows[c] = lerp(prev, v, v > prev ? BG_ATTACK : BG_RELEASE);
    bgPeak[c] = max(bgRows[c], (bgPeak[c] || 0) - BG_PEAK_FALL);
    const cnt = round(bgRows[c] * maxStack);
    const x = offX + c * BG_DOT_GAP;
    for (let k = 0; k < cnt; k++) circle(x, baseY - k * BG_DOT_GAP, BG_DOT_SIZE);
    const pk = round(bgPeak[c] * maxStack);
    if (pk > cnt && pk > 0) circle(x, baseY - pk * BG_DOT_GAP, BG_DOT_SIZE);
  }
}

function setupMusic() {
  if (!MUSIC_FILES.length) return;
  music = new Audio();
  music.volume = MUSIC_VOLUME;
  music.preload = "auto";
  music.addEventListener("ended", () => { musicSkip(1); });
  music.addEventListener("error", () => { console.log("노래 파일을 못 찾았어요: " + MUSIC_FILES[musicIdx]); });
  musicLoad(0);
  musicPlay();
}

function musicLoad(i) {
  const n = MUSIC_FILES.length;
  musicIdx = ((i % n) + n) % n;
  music.src = encodeURI(MUSIC_FILES[musicIdx]);
}

function musicPlay() {
  const pr = music.play();
  if (pr && pr.catch) pr.catch(() => {});
}

function musicToggle() {
  if (!music) return;
  if (musicWant && !music.paused) {
    musicWant = false;
    music.pause();
  } else {
    musicWant = true;
    musicPlay();
  }
}

function musicSkip(d) {
  if (!music) return;
  musicLoad(musicIdx + d);
  if (musicWant) musicPlay();
}

function overMusicBtn() {
  for (const b of musicBtns) {
    if (dist(mouseX, mouseY, b.x, b.y) < b.r) return b;
  }
  return null;
}

function drawMusicButtons(x0, y0, w, h, a) {
  musicBtns = [];
  if (!music || a <= 0.001) return;
  const cx = x0 + w / 2, cy = y0 + h / 2;
  const m = h * MUSIC_BTN_MAIN, sd = h * MUSIC_BTN_SIDE;
  const gap = h * MUSIC_BTN_GAP;
  noStroke();
  fill(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2], 255 * a);
  if (musicWant) {
    const bw = m * 0.3;
    rect(cx - m * 0.4, cy - m / 2, bw, m);
    rect(cx + m * 0.4 - bw, cy - m / 2, bw, m);
  } else {
    triangle(cx - m * 0.4, cy - m / 2, cx - m * 0.4, cy + m / 2, cx + m * 0.5, cy);
  }
  const nx = cx + gap, px = cx - gap;
  const bar = sd * 0.2;
  triangle(nx - sd / 2, cy - sd / 2, nx - sd / 2, cy + sd / 2, nx + sd / 2 - bar, cy);
  rect(nx + sd / 2 - bar, cy - sd / 2, bar, sd);
  triangle(px + sd / 2, cy - sd / 2, px + sd / 2, cy + sd / 2, px - sd / 2 + bar, cy);
  rect(px - sd / 2, cy - sd / 2, bar, sd);
  if (a > 0.5 && !panelOpen) {
    const hr = (s2) => max(s2 * 0.8, 9);
    musicBtns.push({ x: cx, y: cy, r: hr(m), act: musicToggle });
    musicBtns.push({ x: nx, y: cy, r: hr(sd), act: () => musicSkip(1) });
    musicBtns.push({ x: px, y: cy, r: hr(sd), act: () => musicSkip(-1) });
  }
}

function overLogo() {
  if (!logoBox || panelOpen) return false;
  return mouseX > logoBox.x && mouseX < logoBox.x + logoBox.w && mouseY > logoBox.y && mouseY < logoBox.y + logoBox.h;
}

function playLogoSound() {
  if (!logoSound || logoSoundPlaying) return;
  logoSoundPlaying = true;
  logoSound.currentTime = 0;
  const pr = logoSound.play();
  if (pr && pr.catch) pr.catch(() => { logoSoundPlaying = false; });
}

function startBurst() {
  if (!logoImg || !logoDots.length) return;
  const cx = logoImg.width / 2, cy = logoImg.height / 2;
  for (const d of logoDots) {
    const a = Math.atan2(d.y - cy, d.x - cx) + (Math.random() - 0.5) * 2 * BURST_SPREAD;
    const r = BURST_DIST * (0.35 + Math.random() * 0.65);
    d.bx = Math.cos(a) * r;
    d.by = Math.sin(a) * r;
  }
  burstStart = millis();
}

function burstAmount() {
  if (burstStart < 0) return 0;
  const t = millis() - burstStart;
  if (t < BURST_OUT) return 1 - Math.pow(1 - t / BURST_OUT, 3);
  if (t < BURST_OUT + BURST_HOLD) return 1;
  const u = (t - BURST_OUT - BURST_HOLD) / BURST_BACK;
  if (u >= 1) {
    burstStart = -1;
    return 0;
  }
  return 1 - easeInOut(u);
}

function drawLogoLabel(lx, ly, lw, lh) {
  const now = millis();
  const dt = min(100, now - (logoLabelLast || now));
  logoLabelLast = now;
  if (!logoLabelImg || !logoLabelDots.length) return;
  const w = lw * LOGO_LABEL_W;
  const sc = w / logoLabelImg.width;
  const h = logoLabelImg.height * sc;
  const x0 = width / 2 - w / 2;
  const y0 = ly + lh + LOGO_LABEL_GAP;
  const pad = 10;
  const overLogo = mouseX > lx - pad && mouseX < lx + lw + pad && mouseY > ly - pad && mouseY < ly + lh + pad;
  const overLabel = logoLabelV > 0 && mouseX > x0 - pad && mouseX < x0 + w + pad && mouseY > ly && mouseY < y0 + h + pad;
  const target = !panelOpen && (overLogo || overLabel);
  if (target) logoLabelV = min(1, logoLabelV + dt / LABEL_BUILD_TIME);
  else logoLabelV = max(0, logoLabelV - dt / LABEL_OUT_TIME);
  if (target) labelBoxV = max(0, labelBoxV - dt / LABEL_BOX_OUT);
  else if (logoLabelV <= 0) labelBoxV = min(1, labelBoxV + dt / LABEL_BOX_IN);
  labelBox = { x: x0, y: y0, w: w, h: h };
  const ba = labelBoxV * easeInOut(constrain(cdScroll + 1, 0, 1));
  if (ba > 0.001) {
    softShadow([[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]], null, LABEL_BOX_SHADOW * ba, LABEL_BOX_BLUR);
    noStroke();
    fill(255, 255 * ba);
    rect(x0, y0, w, h);
  }
  drawMusicButtons(x0, y0, w, h, ba);
  const v = logoLabelV;
  if (v <= 0) return;
  const step = floor(now / LABEL_FLICKER_MS);
  noStroke();
  fill(DOT_COLOR[0], DOT_COLOR[1], DOT_COLOR[2]);
  for (const d of logoLabelDots) {
    const th = d.u * (1 - LABEL_SPARK) + LABEL_SPARK;
    let on;
    if (v >= th) on = true;
    else if (v >= th - LABEL_SPARK) on = dotRand(d.s + step * 7.13) < 0.5;
    else on = false;
    if (on) circle(x0 + d.x * sc, y0 + d.y * sc, d.r * 2 * sc);
  }
}

function isInk(px, i) {
  const k = i * 4;
  if (px[k + 3] < 128) return false;
  return min(px[k], px[k + 1], px[k + 2]) < 200;
}

function findBlobs(img) {
  img.loadPixels();
  const w = img.width, h = img.height, px = img.pixels;
  const seen = new Uint8Array(w * h);
  const blobs = [];
  const stack = [];
  for (let i = 0; i < w * h; i++) {
    if (seen[i] || !isInk(px, i)) continue;
    let minX = w, minY = h, maxX = 0, maxY = 0, count = 0;
    stack.push(i);
    seen[i] = 1;
    while (stack.length) {
      const j = stack.pop();
      const x = j % w, y = (j - x) / w;
      count++;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
      const nb = [j - 1, j + 1, j - w, j + w];
      for (let k = 0; k < 4; k++) {
        const q = nb[k];
        if (q < 0 || q >= w * h || seen[q]) continue;
        if ((k === 0 && x === 0) || (k === 1 && x === w - 1)) continue;
        if (!isInk(px, q)) continue;
        seen[q] = 1;
        stack.push(q);
      }
    }
    if (count > 30) blobs.push({ x: minX, y: minY, w: maxX - minX + 1, h: maxY - minY + 1 });
  }
  return blobs;
}

function buildDots(img) {
  const raw = findBlobs(img);
  if (!raw.length) return [];
  const med = (arr) => { const a = arr.slice().sort((p, q) => p - q); return a[floor(a.length / 2)]; };
  const d = med(raw.map((q) => q.w));
  const cluster = (vals) => {
    vals.sort((p, q) => p - q);
    const out = [];
    for (const v of vals) {
      const last = out[out.length - 1];
      if (last && Math.abs(v - last.s / last.n) < d * 0.5) { last.s += v; last.n++; }
      else out.push({ s: v, n: 1 });
    }
    return out.map((c) => c.s / c.n);
  };
  const fillGaps = (c) => {
    if (c.length < 2) return c;
    const diffs = [];
    for (let k = 1; k < c.length; k++) diffs.push(c[k] - c[k - 1]);
    const p = med(diffs);
    const out = [c[0]];
    for (let k = 1; k < c.length; k++) {
      const prev = out[out.length - 1];
      const steps = max(1, round((c[k] - prev) / p));
      for (let j = 1; j < steps; j++) out.push(prev + (c[k] - prev) * j / steps);
      out.push(c[k]);
    }
    return out;
  };
  const colsX = fillGaps(cluster(raw.map((q) => q.x + q.w / 2)));
  const rowsY = fillGaps(cluster(raw.filter((q) => q.h < d * 1.5).map((q) => q.y + q.h / 2)));
  if (rowsY.length > 1) {
    const py = (rowsY[rowsY.length - 1] - rowsY[0]) / (rowsY.length - 1);
    while (rowsY[0] - py > 0) rowsY.unshift(rowsY[0] - py);
    while (rowsY[rowsY.length - 1] + py < img.height) rowsY.push(rowsY[rowsY.length - 1] + py);
  }
  const px = img.pixels, W = img.width;
  const dots = [];
  for (const x of colsX) {
    for (const y of rowsY) {
      if (!isInk(px, floor(x) + floor(y) * W)) continue;
      dots.push({ x, y, r: d / 2, u: Math.random(), s: Math.random() * 1000 });
    }
  }
  return dots;
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
