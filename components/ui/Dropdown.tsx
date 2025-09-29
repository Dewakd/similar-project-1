import React, { useState, useRef, useEffect, forwardRef, createContext, useContext } from 'react';
import { cn } from '@/lib/utils';
import { createPortal } from 'react-dom';
import {
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Check,
  Circle,
  Dot,
  MoreHorizontal,
  MoreVertical,
  Settings,
  User,
  LogOut,
  Edit,
  Delete,
  Copy,
  Share,
  Download,
  Upload,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Star,
  Heart,
  Bookmark,
  Flag,
  Tag,
  Filter,
  Search,
  Plus,
  Minus,
  X,
  Info,
  AlertCircle,
  CheckCircle,
  XCircle,
  AlertTriangle,
  HelpCircle,
  Mail,
  Phone,
  MessageCircle,
  Calendar,
  Clock,
  MapPin,
  Globe,
  Link,
  ExternalLink,
  Home,
  Building,
  Users,
  UserPlus,
  UserMinus,
  UserCheck,
  UserX,
  Shield,
  ShieldCheck,
  ShieldX,
  Key,
  CreditCard,
  DollarSign,
  TrendingUp,
  TrendingDown,
  BarChart,
  PieChart,
  Activity,
  Zap,
  Bell,
  BellOff,
  Volume,
  VolumeX,
  Play,
  Pause,
  Stop,
  SkipBack,
  SkipForward,
  Repeat,
  Shuffle,
  Music,
  Image,
  Video,
  File,
  FileText,
  Folder,
  Archive,
  Package,
  Truck,
  Car,
  Plane,
  Ship,
  Bike,
  Walk,
  Navigation,
  Compass,
  Map,
  Route,
  Target,
  Focus,
  Maximize,
  Minimize,
  Move,
  RotateCw,
  RotateCcw,
  FlipHorizontal,
  FlipVertical,
  Crop,
  Scissors,
  PaintBucket,
  Palette,
  Brush,
  Pen,
  Pencil,
  Eraser,
  Ruler,
  Grid,
  Layout,
  Columns,
  Rows,
  Sidebar,
  Layers,
  Group,
  Ungroup,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Undo,
  Redo,
  Save,
  Print,
  Scan,
  Camera,
  Mic,
  MicOff,
  Headphones,
  Speaker,
  Monitor,
  Smartphone,
  Tablet,
  Laptop,
  Desktop,
  Server,
  Database,
  Cloud,
  CloudUpload,
  CloudDownload,
  Wifi,
  WifiOff,
  Signal,
  Battery,
  BatteryLow,
  Power,
  PowerOff,
  Refresh,
  RefreshCw,
  RefreshCcw,
  RotateCcw as Rotate,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ArrowUpLeft,
  ArrowDownRight,
  ArrowDownLeft,
  ChevronsUp,
  ChevronsDown,
  ChevronsLeft,
  ChevronsRight,
  CornerUpLeft,
  CornerUpRight,
  CornerDownLeft,
  CornerDownRight,
  MousePointer,
  MousePointer2,
  Hand,
  Grab,
  GripHorizontal,
  GripVertical,
  Menu,
  List,
  Grid3X3,
  LayoutGrid,
  LayoutList,
  Table,
  Kanban,
  Calendar as CalendarIcon,
  Clock as ClockIcon,
  Timer,
  Stopwatch,
  AlarmClock,
  Sun,
  Moon,
  Star as StarIcon,
  Cloud as CloudIcon,
  CloudRain,
  CloudSnow,
  Umbrella,
  Thermometer,
  Wind,
  Sunrise,
  Sunset,
  Mountain,
  Tree,
  Flower,
  Leaf,
  Seedling,
  Apple,
  Coffee,
  Pizza,
  Utensils,
  Wine,
  Beer,
  IceCream,
  Cake,
  Gift,
  ShoppingCart,
  ShoppingBag,
  Store,
  CreditCard as Card,
  Wallet,
  Receipt,
  Tag as TagIcon,
  Percent,
  Calculator,
  Scale,
  Ruler as RulerIcon,
  Paperclip,
  Pin,
  Pushpin,
  Bookmark as BookmarkIcon,
  Book,
  BookOpen,
  Library,
  GraduationCap,
  School,
  University,
  Award,
  Trophy,
  Medal,
  Crown,
  Gem,
  Diamond,
  Coins,
  Banknote,
  PiggyBank,
  Vault,
  Safe,
  Lock as LockIcon,
  Unlock as UnlockIcon,
  Key as KeyIcon,
  Fingerprint,
  Scan as ScanIcon,
  QrCode,
  Barcode,
  IdCard,
  CreditCard as CreditCardIcon,
  Passport,
  Ticket,
  Receipt as ReceiptIcon,
  Invoice,
  FileSpreadsheet,
  FileBarChart,
  PresentationChart,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  BarChart2,
  BarChart3,
  BarChart4,
  LineChart as LineChartIcon,
  PieChart as PieChartIcon,
  Doughnut,
  Activity as ActivityIcon,
  Pulse,
  Heartbeat,
  Stethoscope,
  Pill,
  Syringe,
  Bandage,
  Thermometer as ThermometerIcon,
  Weight,
  Scale3D,
  Dumbbell,
  Bike as BikeIcon,
  Run,
  Walk as WalkIcon,
  Footprints,
  Baby,
  Child,
  Adult,
  Elderly,
  Male,
  Female,
  Transgender,
  Accessibility,
  Wheelchair,
  Blind,
  Deaf,
  SignLanguage,
  Braille,
  VoiceOver,
  ClosedCaptions,
  Subtitles,
  AudioDescription,
  HighContrast,
  LargeText,
  Magnifier,
  ZoomIn,
  ZoomOut,
  Focus as FocusIcon,
  Crosshair,
  Target as TargetIcon,
  Bullseye,
  Dart,
  Bow,
  Sword,
  Shield as ShieldIcon,
  Helmet,
  Armor,
  Gauntlet,
  Boot,
  Hat,
  Glasses,
  Sunglasses,
  Watch,
  Ring,
  Necklace,
  Earrings,
  Bracelet,
  Anklet,
  Piercing,
  Tattoo,
  Makeup,
  Lipstick,
  Mascara,
  Eyeshadow,
  Foundation,
  Blush,
  Concealer,
  Powder,
  Bronzer,
  Highlighter,
  Contour,
  Primer,
  Setting,
  Spray,
  Brush as BrushIcon,
  Sponge,
  Mirror,
  Comb,
  Hairbrush,
  Hairdryer,
  Straightener,
  Curler,
  Scissors as ScissorsIcon,
  Razor,
  Shampoo,
  Conditioner,
  Soap,
  Lotion,
  Cream,
  Serum,
  Moisturizer,
  Cleanser,
  Toner,
  Exfoliant,
  Mask,
  Scrub,
  Oil,
  Balm,
  Gel,
  Foam,
  Mist,
  Essence,
  Ampoule,
  Treatment,
  Repair,
  Renewal,
  Rejuvenation,
  AntiAging,
  Whitening,
  Brightening,
  Hydrating,
  Nourishing,
  Soothing,
  Calming,
  Healing,
  Protective,
  Sunscreen,
  SPF,
  UVA,
  UVB,
  Vitamin,
  Mineral,
  Antioxidant,
  Collagen,
  Elastin,
  Hyaluronic,
  Retinol,
  Peptide,
  AHA,
  BHA,
  Glycolic,
  Salicylic,
  Lactic,
  Mandelic,
  Kojic,
  Arbutin,
  Niacinamide,
  Ceramide,
  Squalane,
  Jojoba,
  Rosehip,
  Argan,
  Coconut,
  Shea,
  Cocoa,
  Mango,
  Avocado as AvocadoIcon,
  Olive,
  Sunflower,
  Almond,
  Walnut,
  Pecan,
  Hazelnut,
  Pistachio,
  Cashew,
  Peanut,
  Macadamia,
  Brazil,
  Pine,
  Chestnut,
  Acorn,
  Seed,
  Grain,
  Rice,
  Wheat,
  Oat,
  Barley,
  Rye,
  Quinoa,
  Buckwheat,
  Millet,
  Sorghum,
  Amaranth,
  Chia,
  Flax,
  Hemp,
  Sesame,
  Poppy,
  Pumpkin,
  Sunflower as SunflowerIcon,
  Watermelon as WatermelonIcon,
  Cantaloupe,
  Honeydew,
  Papaya,
  Mango as MangoIcon,
  Pineapple,
  Coconut as CoconutIcon,
  Kiwi,
  Passion,
  Dragon,
  Star as StarFruit,
  Lychee,
  Rambutan,
  Longan,
  Durian,
  Jackfruit,
  Breadfruit,
  Plantain,
  Banana,
  Apple as AppleIcon,
  Pear,
  Peach,
  Plum,
  Apricot,
  Cherry,
  Grape,
  Strawberry,
  Raspberry,
  Blackberry,
  Blueberry,
  Cranberry,
  Gooseberry,
  Elderberry,
  Mulberry,
  Boysenberry,
  Loganberry,
  Cloudberry,
  Lingonberry,
  Huckleberry,
  Bilberry,
  Currant,
  Raisin,
  Date,
  Fig,
  Prune,
  Orange,
  Lemon,
  Lime,
  Grapefruit,
  Tangerine,
  Mandarin,
  Clementine,
  Satsuma,
  Yuzu,
  Bergamot,
  Pomelo,
  Citron,
  Buddha,
  Hand,
  Finger,
  Lime as FingerLime,
  Blood,
  Orange as BloodOrange,
  Navel,
  Orange as NavelOrange,
  Valencia,
  Orange as ValenciaOrange,
  Cara,
  Cara as CaraCara,
  Jaffa,
  Orange as JaffaOrange,
  Seville,
  Orange as SevilleOrange,
  Bitter,
  Orange as BitterOrange,
  Sweet,
  Orange as SweetOrange,
  Juice,
  Orange as JuiceOrange,
  Zest,
  Peel,
  Pulp,
  Segment,
  Slice,
  Wedge,
  Juice as JuiceIcon,
  Smoothie,
  Shake,
  Cocktail,
  Mocktail,
  Soda,
  Cola,
  Lemonade,
  Iced,
  Tea,
  Coffee as CoffeeIcon,
  Espresso,
  Cappuccino,
  Latte,
  Macchiato,
  Mocha,
  Americano,
  Frappuccino,
  Cold,
  Brew,
  French,
  Press,
  Pour,
  Over,
  Drip,
  Instant,
  Decaf,
  Caffeine,
  Bean,
  Ground,
  Roast,
  Dark,
  Medium,
  Light,
  Blonde,
  Pike,
  Place,
  Veranda,
  Blend,
  Single,
  Origin,
  Fair,
  Trade,
  Organic,
  Shade,
  Grown,
  Rainforest,
  Alliance,
  Bird,
  Friendly,
  Direct,
  Trade as TradeIcon,
  Farmer,
  Cooperative,
  Plantation,
  Estate,
  Farm,
  Harvest,
  Processing,
  Washing,
  Drying,
  Milling,
  Sorting,
  Grading,
  Cupping,
  Tasting,
  Notes,
  Flavor,
  Profile,
  Aroma,
  Body,
  Acidity,
  Sweetness,
  Bitterness,
  Aftertaste,
  Finish,
  Balance,
  Complexity,
  Intensity,
  Strength,
  Boldness,
  Richness,
  Smoothness,
  Creaminess,
  Fruitiness,
  Floral,
  Nutty,
  Chocolatey,
  Caramel,
  Vanilla,
  Spicy,
  Earthy,
  Woody,
  Smoky,
  Herbal,
  Citrusy,
  Berry,
  Wine,
  Like,
  Bright,
  Clean,
  Crisp,
  Fresh,
  Vibrant,
  Lively,
  Sparkling,
  Effervescent,
  Bubbly,
  Fizzy,
  Carbonated,
  Still,
  Flat,
  Diluted,
  Concentrated,
  Thick,
  Thin,
  Viscous,
  Syrupy,
  Watery,
  Cloudy,
  Clear,
  Transparent,
  Opaque,
  Translucent,
  Milky,
  Creamy,
  Foamy,
  Frothy,
  Bubbly as BubblyIcon,
  Sparkling as SparklingIcon,
  Effervescent as EffervescentIcon,
  Carbonated as CarbonatedIcon,
  Gaseous,
  Liquid,
  Solid,
  Frozen,
  Melted,
  Dissolved,
  Suspended,
  Emulsified,
  Homogenized,
  Pasteurized,
  Sterilized,
  Filtered,
  Purified,
  Distilled,
  Boiled,
  Heated,
  Cooled,
  Chilled,
  Iced as IcedIcon,
  Frozen as FrozenIcon,
  Thawed,
  Defrosted,
  Refrigerated,
  Preserved,
  Canned,
  Bottled,
  Jarred,
  Packaged,
  Wrapped,
  Sealed,
  Opened,
  Closed,
  Locked as LockedIcon,
  Unlocked as UnlockedIcon,
  Secured,
  Protected,
  Encrypted,
  Decrypted,
  Encoded,
  Decoded,
  Compressed,
  Decompressed,
  Zipped,
  Unzipped,
  Archived as ArchivedIcon,
  Extracted,
  Imported,
  Exported,
  Uploaded,
  Downloaded,
  Synced,
  Backed,
  Up,
  Restored,
  Recovered,
  Deleted as DeletedIcon,
  Removed,
  Erased,
  Wiped,
  Cleared,
  Emptied,
  Filled,
  Loaded,
  Unloaded,
  Installed,
  Uninstalled,
  Updated,
  Upgraded,
  Downgraded,
  Patched,
  Fixed,
  Repaired,
  Broken,
  Damaged,
  Corrupted,
  Infected,
  Cleaned,
  Scanned,
  Verified,
  Validated,
  Authenticated,
  Authorized,
  Unauthorized,
  Denied,
  Granted,
  Allowed,
  Blocked,
  Banned,
  Suspended,
  Activated,
  Deactivated,
  Enabled,
  Disabled,
  On,
  Off,
  Online,
  Offline,
  Connected,
  Disconnected,
  Paired,
  Unpaired,
  Linked,
  Unlinked,
  Joined,
  Left,
  Entered,
  Exited,
  Logged,
  In,
  Out,
  Signed,
  Up,
  Down,
  Registered,
  Unregistered,
  Subscribed,
  Unsubscribed,
  Followed,
  Unfollowed,
  Liked,
  Unliked,
  Loved,
  Unloved,
  Favorited,
  Unfavorited,
  Bookmarked,
  Unbookmarked,
  Shared,
  Unshared,
  Published,
  Unpublished,
  Draft,
  Final,
  Pending,
  Approved,
  Rejected,
  Cancelled,
  Completed,
  Incomplete,
  Finished,
  Unfinished,
  Started,
  Stopped,
  Paused,
  Resumed,
  Continued,
  Interrupted,
  Delayed,
  Scheduled,
  Unscheduled,
  Planned,
  Unplanned,
  Expected,
  Unexpected,
  Predicted,
  Unpredicted,
  Forecasted,
  Estimated,
  Calculated,
  Measured,
  Counted,
  Tracked,
  Monitored,
  Observed,
  Watched,
  Viewed,
  Seen,
  Unseen,
  Visible,
  Invisible,
  Hidden,
  Shown,
  Displayed,
  Rendered,
  Drawn,
  Painted,
  Colored,
  Shaded,
  Highlighted,
  Emphasized,
  Focused,
  Blurred,
  Sharp,
  Soft,
  Hard,
  Smooth,
  Rough,
  Bumpy,
  Flat,
  Curved,
  Straight,
  Bent,
  Twisted,
  Turned,
  Rotated,
  Flipped,
  Mirrored,
  Reflected,
  Inverted,
  Reversed,
  Backward,
  Forward,
  Upward,
  Downward,
  Leftward,
  Rightward,
  Inward,
  Outward,
  Inside,
  Outside,
  Above,
  Below,
  Over,
  Under,
  Beside,
  Between,
  Among,
  Within,
  Without,
  Before,
  After,
  During,
  Since,
  Until,
  While,
  When,
  Where,
  Why,
  How,
  What,
  Who,
  Which,
  Whose,
  Whom,
  This,
  That,
  These,
  Those,
  Here,
  There,
  Everywhere,
  Nowhere,
  Somewhere,
  Anywhere,
  Always,
  Never,
  Sometimes,
  Often,
  Rarely,
  Seldom,
  Usually,
  Normally,
  Typically,
  Generally,
  Specifically,
  Particularly,
  Especially,
  Mainly,
  Mostly,
  Partly,
  Completely,
  Totally,
  Fully,
  Entirely,
  Wholly,
  Partially,
  Slightly,
  Barely,
  Hardly,
  Nearly,
  Almost,
  Quite,
  Very,
  Extremely,
  Incredibly,
  Amazingly,
  Surprisingly,
  Remarkably,
  Notably,
  Significantly,
  Considerably,
  Substantially,
  Dramatically,
  Drastically,
  Radically,
  Fundamentally,
  Essentially,
  Basically,
  Simply,
  Merely,
  Just,
  Only,
  Alone,
  Together,
  Apart,
  Separate,
  Combined,
  United,
  Divided,
  Split,
  Broken as BrokenIcon,
  Fixed as FixedIcon,
  Repaired as RepairedIcon,
  Restored as RestoredIcon,
  Renewed,
  Refreshed,
  Updated as UpdatedIcon,
  Upgraded as UpgradedIcon,
  Improved,
  Enhanced,
  Optimized,
  Refined,
  Polished,
  Perfected,
  Completed as CompletedIcon,
  Finished as FinishedIcon,
  Done,
  Ready,
  Prepared,
  Set,
  Go,
  Start,
  Begin,
  Initiate,
  Launch,
  Open as OpenIcon,
  Close,
  Shut,
  Lock as LockAction,
  Unlock as UnlockAction,
  Secure,
  Protect,
  Guard,
  Defend,
  Shield as ShieldAction,
  Cover,
  Hide,
  Conceal,
  Reveal,
  Show,
  Display as DisplayAction,
  Present,
  Exhibit,
  Demonstrate,
  Illustrate,
  Explain,
  Describe,
  Define,
  Clarify,
  Specify,
  Detail,
  Elaborate,
  Expand,
  Extend,
  Stretch,
  Reach,
  Touch,
  Feel,
  Sense,
  Perceive,
  Notice,
  Observe as ObserveAction,
  Watch as WatchAction,
  Look,
  See,
  View as ViewAction,
  Examine,
  Inspect,
  Check as CheckAction,
  Test,
  Try,
  Attempt,
  Effort,
  Work,
  Labor,
  Task,
  Job,
  Duty,
  Responsibility,
  Role,
  Function,
  Purpose,
  Goal,
  Objective,
  Target as TargetAction,
  Aim,
  Focus as FocusAction,
  Concentrate,
  Attention,
  Interest,
  Concern,
  Care,
  Love as LoveAction,
  Like as LikeAction,
  Enjoy,
  Appreciate,
  Value,
  Respect,
  Honor,
  Admire,
  Praise,
  Compliment,
  Thank,
  Gratitude,
  Appreciation,
  Recognition,
  Acknowledgment,
  Credit,
  Attribution,
  Source,
  Origin,
  Beginning,
  Start as StartAction,
  End,
  Finish as FinishAction,
  Complete as CompleteAction,
  Conclude,
  Terminate,
  Stop as StopAction,
  Halt,
  Pause as PauseAction,
  Break,
  Rest,
  Relax,
  Calm,
  Peace,
  Quiet,
  Silence,
  Noise,
  Sound,
  Audio,
  Music as MusicAction,
  Song,
  Melody,
  Harmony,
  Rhythm,
  Beat,
  Tempo,
  Volume as VolumeAction,
  Loud,
  Soft as SoftAction,
  High,
  Low,
  Fast,
  Slow,
  Quick,
  Rapid,
  Swift,
  Speed,
  Velocity,
  Acceleration,
  Deceleration,
  Movement,
  Motion,
  Action,
  Activity as ActivityAction,
  Event,
  Occurrence,
  Happening,
  Incident,
  Situation,
  Circumstance,
  Condition,
  State,
  Status,
  Position,
  Location,
  Place,
  Spot,
  Point,
  Area,
  Region,
  Zone,
  Territory,
  Domain,
  Field,
  Scope,
  Range,
  Extent,
  Limit,
  Boundary,
  Border,
  Edge,
  Corner,
  Side,
  Top,
  Bottom,
  Left,
  Right,
  Center,
  Middle,
  Front,
  Back,
  Interior,
  Exterior,
  Surface,
  Depth,
  Height,
  Width,
  Length,
  Size,
  Scale,
  Proportion,
  Ratio,
  Percentage,
  Fraction,
  Decimal,
  Number,
  Digit,
  Figure,
  Amount,
  Quantity,
  Count,
  Total,
  Sum,
  Average,
  Mean,
  Median,
  Mode,
  Minimum,
  Maximum,
  Range as RangeAction,
  Variance,
  Deviation,
  Standard,
  Normal,
  Typical as TypicalAction,
  Common,
  Usual,
  Regular,
  Ordinary,
  Standard as StandardAction,
  Basic,
  Simple as SimpleAction,
  Easy,
  Difficult,
  Hard as HardAction,
  Complex,
  Complicated,
  Advanced,
  Expert,
  Professional,
  Skilled,
  Experienced,
  Qualified,
  Certified,
  Licensed,
  Authorized as AuthorizedAction,
  Approved as ApprovedAction,
  Verified as VerifiedAction,
  Validated as ValidatedAction,
  Confirmed,
  Accepted,
  Agreed,
  Consented,
  Permitted,
  Allowed as AllowedAction,
  Enabled as EnabledAction,
  Activated as ActivatedAction,
  Available,
  Accessible,
  Reachable,
  Obtainable,
  Achievable,
  Possible,
  Feasible,
  Viable,
  Practical,
  Realistic,
  Reasonable,
  Logical,
  Rational,
  Sensible,
  Wise,
  Smart,
  Intelligent,
  Clever,
  Brilliant,
  Genius,
  Talented,
  Gifted,
  Skilled as SkilledAction,
  Capable,
  Able,
  Competent,
  Proficient,
  Expert as ExpertAction,
  Master,
  Champion,
  Winner,
  Victor,
  Success,
  Achievement,
  Accomplishment,
  Attainment,
  Fulfillment,
  Satisfaction,
  Happiness,
  Joy,
  Pleasure,
  Delight,
  Enjoyment,
  Fun,
  Entertainment,
  Amusement,
  Recreation,
  Leisure,
  Hobby,
  Interest as InterestAction,
  Passion,
  Enthusiasm,
  Excitement,
  Thrill,
  Adventure,
  Experience,
  Journey,
  Trip,
  Travel,
  Vacation,
  Holiday,
  Break as BreakAction,
  Rest as RestAction,
  Sleep,
  Dream,
  Wake,
  Morning,
  Afternoon,
  Evening,
  Night,
  Day,
  Week,
  Month,
  Year,
  Decade,
  Century,
  Millennium,
  Era,
  Age,
  Period,
  Time as TimeAction,
  Moment,
  Instant,
  Second,
  Minute,
  Hour,
  Today,
  Tomorrow,
  Yesterday,
  Now,
  Then,
  Soon,
  Later,
  Early,
  Late,
  Past,
  Present,
  Future,
  History,
  Memory,
  Remembrance,
  Recollection,
  Recall,
  Reminder,
  Note,
  Message,
  Communication,
  Information,
  Data,
  Knowledge,
  Wisdom,
  Understanding,
  Comprehension,
  Insight,
  Awareness,
  Consciousness,
  Mind,
  Brain,
  Thought,
  Idea,
  Concept,
  Theory,
  Hypothesis,
  Assumption,
  Belief,
  Opinion,
  View,
  Perspective,
  Viewpoint,
  Standpoint,
  Position as PositionAction,
  Stance,
  Attitude,
  Approach,
  Method,
  Technique,
  Strategy,
  Plan,
  Scheme,
  Design,
  Blueprint,
  Layout as LayoutAction,
  Structure,
  Framework,
  System,
  Process,
  Procedure,
  Protocol,
  Rule,
  Regulation,
  Law,
  Policy,
  Guideline,
  Instruction,
  Direction,
  Command,
  Order,
  Request,
  Demand,
  Requirement,
  Need,
  Want,
  Desire,
  Wish,
  Hope,
  Expectation,
  Anticipation,
  Prediction,
  Forecast,
  Estimate,
  Calculation,
  Measurement,
  Assessment,
  Evaluation,
  Analysis,
  Examination,
  Investigation,
  Research,
  Study,
  Survey,
  Poll,
  Vote,
  Election,
  Choice,
  Selection,
  Option,
  Alternative,
  Possibility,
  Opportunity,
  Chance,
  Risk,
  Danger,
  Threat,
  Warning,
  Alert,
  Alarm,
  Emergency,
  Crisis,
  Problem,
  Issue,
  Challenge,
  Difficulty,
  Obstacle,
  Barrier,
  Hurdle,
  Block,
  Stop as StopIcon,
  Pause as PauseIcon,
  Play as PlayIcon,
  Record,
  Capture,
  Take,
  Get,
  Obtain,
  Acquire,
  Gain,
  Earn,
  Win,
  Lose,
  Fail,
  Succeed,
  Achieve as AchieveAction,
  Accomplish,
  Attain,
  Reach as ReachAction,
  Arrive,
  Depart,
  Leave,
  Go as GoAction,
  Come,
  Return,
  Back as BackAction,
  Forward as ForwardAction,
  Next,
  Previous,
  First,
  Last,
  Final as FinalAction,
  Initial,
  Original,
  New,
  Old,
  Fresh,
  Stale,
  Recent,
  Ancient,
  Modern,
  Contemporary,
  Current,
  Latest,
  Newest,
  Oldest,
  Youngest,
  Eldest,
  Senior,
  Junior,
  Adult as AdultAction,
  Child as ChildAction,
  Baby as BabyAction,
  Parent,
  Mother,
  Father,
  Son,
  Daughter,
  Brother,
  Sister,
  Family,
  Relative,
  Friend,
  Enemy,
  Stranger,
  Neighbor,
  Colleague,
  Partner,
  Teammate,
  Competitor,
  Rival,
  Opponent,
  Ally,
  Helper,
  Assistant,
  Support,
  Help,
  Aid,
  Assistance,
  Service,
  Favor,
  Kindness,
  Generosity,
  Charity,
  Donation,
  Gift as GiftAction,
  Present as PresentAction,
  Surprise,
  Secret,
  Mystery,
  Puzzle,
  Riddle,
  Question,
  Answer,
  Solution,
  Resolution,
  Conclusion,
  Result,
  Outcome,
  Consequence,
  Effect,
  Impact,
  Influence,
  Power as PowerAction,
  Strength,
  Force,
  Energy,
  Effort as EffortAction,
  Work as WorkAction,
  Labor as LaborAction,
  Job as JobAction,
  Career,
  Profession,
  Occupation,
  Business,
  Company,
  Organization,
  Institution,
  Agency,
  Department,
  Division,
  Section,
  Unit,
  Team,
  Group as GroupAction,
  Club,
  Society,
  Association,
  Union,
  Alliance,
  Partnership,
  Collaboration,
  Cooperation,
  Coordination,
  Communication as CommunicationAction,
  Conversation,
  Discussion,
  Dialogue,
  Debate,
  Argument,
  Disagreement,
  Conflict,
  Fight,
  War,
  Battle,
  Combat,
  Competition,
  Contest,
  Match,
  Game,
  Sport,
  Exercise,
  Training,
  Practice,
  Rehearsal,
  Preparation,
  Planning,
  Organization as OrganizationAction,
  Management,
  Administration,
  Control,
  Supervision,
  Oversight,
  Monitoring,
  Tracking,
  Following,
  Pursuing,
  Chasing,
  Hunting,
  Searching,
  Looking as LookingAction,
  Finding,
  Discovering,
  Exploring,
  Investigating as InvestigatingAction,
  Researching,
  Studying as StudyingAction,
  Learning,
  Teaching,
  Education,
  School as SchoolAction,
  University as UniversityAction,
  College,
  Academy,
  Institute,
  Center as CenterAction,
  Facility,
  Building as BuildingAction,
  Structure as StructureAction,
  Construction,
  Architecture,
  Design as DesignAction,
  Art,
  Creativity,
  Innovation,
  Invention,
  Discovery,
  Creation,
  Production,
  Manufacturing,
  Making,
  Building as BuildingProcess,
  Creating,
  Developing,
  Growing,
  Expanding,
  Increasing,
  Decreasing,
  Reducing,
  Shrinking,
  Contracting,
  Compressing,
  Expanding as ExpandingAction,
  Stretching,
  Extending,
  Lengthening,
  Shortening,
  Widening,
  Narrowing,
  Thickening,
  Thinning,
  Deepening,
  Shallowing,
  Raising,
  Lowering,
  Lifting,
  Dropping,
  Falling,
  Rising,
  Climbing,
  Descending,
  Ascending,
  Moving as MovingAction,
  Traveling as TravelingAction,
  Walking as WalkingAction,
  Running,
  Jogging,
  Sprinting,
  Marathon,
  Racing,
  Driving,
  Riding,
  Flying,
  Swimming,
  Diving,
  Jumping,
  Leaping,
  Hopping,
  Skipping,
  Dancing,
  Singing,
  Playing as PlayingAction,
  Performing,
  Acting,
  Entertaining,
  Amusing,
  Laughing,
  Smiling,
  Crying,
  Weeping,
  Sobbing,
  Mourning,
  Grieving,
  Celebrating,
  Partying,
  Feasting,
  Eating,
  Drinking,
  Cooking,
  Baking,
  Preparing,
  Serving,
  Cleaning,
  Washing,
  Drying,
  Ironing,
  Folding,
  Organizing as OrganizingAction,
  Arranging,
  Sorting,
  Categorizing,
  Classifying,
  Grouping as GroupingAction,
  Separating,
  Dividing,
  Splitting,
  Combining,
  Merging,
  Joining,
  Connecting,
  Linking,
  Attaching,
  Detaching,
  Removing as RemovingAction,
  Adding,
  Including,
  Excluding,
  Containing,
  Holding,
  Carrying,
  Transporting,
  Delivering,
  Shipping,
  Sending,
  Receiving,
  Getting as GettingAction,
  Taking as TakingAction,
  Giving,
  Offering,
  Providing,
  Supplying,
  Distributing,
  Sharing as SharingAction,
  Exchanging,
  Trading,
  Buying,
  Selling,
  Purchasing,
  Shopping,
  Browsing,
  Searching as SearchingAction,
  Finding as FindingAction,
  Locating,
  Positioning,
  Placing,
  Putting,
  Setting as SettingAction,
  Installing,
  Mounting,
  Assembling,
  Constructing,
  Building as BuildingAction2,
  Making as MakingAction,
  Creating as CreatingAction,
  Producing,
  Generating,
  Forming,
  Shaping,
  Molding,
  Carving,
  Cutting,
  Slicing,
  Chopping,
  Dicing,
  Mincing,
  Grinding,
  Crushing,
  Pressing,
  Squeezing,
  Compressing as CompressingAction,
  Expanding as ExpandingAction2,
  Inflating,
  Deflating,
  Pumping,
  Blowing,
  Sucking,
  Breathing,
  Inhaling,
  Exhaling,
  Sighing,
  Yawning,
  Sneezing,
  Coughing,
  Snoring,
  Whistling,
  Humming,
  Singing as SingingAction,
  Shouting,
  Screaming,
  Whispering,
  Talking,
  Speaking,
  Saying,
  Telling,
  Explaining as ExplainingAction,
  Describing as DescribingAction,
  Narrating,
  Reporting,
  Announcing,
  Declaring,
  Proclaiming,
  Stating,
  Mentioning,
  Noting,
  Observing as ObservingAction,
  Noticing,
  Seeing as SeeingAction,
  Looking as LookingAction2,
  Watching as WatchingAction,
  Viewing as ViewingAction,
  Examining as ExaminingAction,
  Inspecting as InspectingAction,
  Checking as CheckingAction,
  Testing as TestingAction,
  Trying as TryingAction,
  Attempting,
  Experimenting,
  Exploring as ExploringAction,
  Investigating as InvestigatingAction2,
  Researching as ResearchingAction,
  Studying as StudyingAction2,
  Learning as LearningAction,
  Understanding as UnderstandingAction,
  Comprehending,
  Grasping,
  Realizing,
  Recognizing,
  Identifying,
  Distinguishing,
  Differentiating,
  Comparing,
  Contrasting,
  Matching,
  Pairing,
  Coupling,
  Connecting as ConnectingAction,
  Linking as LinkingAction,
  Relating,
  Associating,
  Correlating,
  Corresponding,
  Responding,
  Reacting,
  Replying,
  Answering as AnsweringAction,
  Questioning,
  Asking,
  Inquiring,
  Requesting as RequestingAction,
  Demanding as DemandingAction,
  Requiring,
  Needing,
  Wanting as WantingAction,
  Desiring as DesiringAction,
  Wishing as WishingAction,
  Hoping as HopingAction,
  Expecting as ExpectingAction,
  Anticipating as AnticipatingAction,
  Predicting as PredictingAction,
  Forecasting as ForecastingAction,
  Estimating as EstimatingAction,
  Calculating as CalculatingAction,
  Computing,
  Processing,
  Analyzing as AnalyzingAction,
  Evaluating as EvaluatingAction,
  Assessing as AssessingAction,
  Judging,
  Rating,
  Ranking,
  Scoring,
  Grading,
  Marking,
  Labeling,
  Tagging as TaggingAction,
  Naming,
  Titling,
  Heading,
  Captioning,
  Describing as DescribingAction2,
  Defining as DefiningAction,
  Explaining as ExplainingAction2,
  Clarifying as ClarifyingAction,
  Specifying as SpecifyingAction,
  Detailing as DetailingAction,
  Elaborating as ElaboratingAction,
  Expanding as ExpandingAction3,
  Extending as ExtendingAction,
  Stretching as StretchingAction,
  Reaching as ReachingAction,
  Touching as TouchingAction,
  Feeling as FeelingAction,
  Sensing as SensingAction,
  Perceiving as PerceivingAction,
  Experiencing as ExperiencingAction,
  Living,
  Existing,
  Being,
  Becoming,
  Changing,
  Transforming,
  Converting,
  Turning,
  Switching,
  Toggling,
  Flipping,
  Reversing as ReversingAction,
  Inverting as InvertingAction,
  Rotating as RotatingAction,
  Spinning,
  Twisting as TwistingAction,
  Bending,
  Curving,
  Straightening,
  Aligning,
  Adjusting,
  Modifying,
  Editing as EditingAction,
  Revising,
  Updating as UpdatingAction,
  Upgrading as UpgradingAction,
  Improving as ImprovingAction,
  Enhancing as EnhancingAction,
  Optimizing as OptimizingAction,
  Refining as RefiningAction,
  Polishing as PolishingAction,
  Perfecting as PerfectingAction,
  Completing as CompletingAction,
  Finishing as FinishingAction,
  Ending as EndingAction,
  Concluding as ConcludingAction,
  Terminating as TerminatingAction,
  Stopping as StoppingAction,
  Halting as HaltingAction,
  Pausing as PausingAction,
  Breaking as BreakingAction,
  Resting as RestingAction,
  Relaxing as RelaxingAction,
  Calming as CalmingAction,
  Soothing,
  Comforting,
  Consoling,
  Encouraging,
  Supporting as SupportingAction,
  Helping as HelpingAction,
  Assisting as AssistingAction,
  Aiding as AidingAction,
  Serving as ServingAction,
  Caring as CaringAction,
  Loving as LovingAction,
  Liking as LikingAction,
  Enjoying as EnjoyingAction,
  Appreciating as AppreciatingAction,
  Valuing as ValuingAction,
  Respecting as RespectingAction,
  Honoring as HonoringAction,
  Admiring as AdmiringAction,
  Praising as PraisingAction,
  Complimenting as ComplimentingAction,
  Thanking as ThankingAction,
  Congratulating,
  Celebrating as CelebratingAction,
  Cheering,
  Applauding,
  Clapping,
  Whistling as WhistlingAction,
  Booing,
  Jeering,
  Mocking,
  Teasing,
  Joking,
  Laughing as LaughingAction,
  Giggling,
  Chuckling,
  Smirking,
  Grinning,
  Smiling as SmilingAction,
  Frowning,
  Scowling,
  Glaring,
  Staring,
  Gazing,
  Peering,
  Squinting,
  Blinking,
  Winking,
  Rolling,
  Eyes,
  Closing,
  Opening as OpeningAction,
  Shutting as ShuttingAction,
  Locking as LockingAction,
  Unlocking as UnlockingAction,
  Securing as SecuringAction,
  Protecting as ProtectingAction,
  Guarding as GuardingAction,
  Defending as DefendingAction,
  Attacking,
  Fighting as FightingAction,
  Battling as BattlingAction,
  Competing as CompetingAction,
  Contesting,
  Challenging as ChallengingAction,
  Daring,
  Risking,
  Gambling,
  Betting,
  Wagering,
  Playing as PlayingAction2,
  Gaming,
  Sporting,
  Exercising as ExercisingAction,
  Training as TrainingAction,
  Practicing as PracticingAction,
  Rehearsing as RehearsalAction,
  Preparing as PreparingAction,
  Planning as PlanningAction,
  Organizing as OrganizingAction2,
  Managing as ManagingAction,
  Administering,
  Controlling as ControllingAction,
  Supervising as SupervisingAction,
  Overseeing,
  Monitoring as MonitoringAction,
  Tracking as TrackingAction,
  Following as FollowingAction,
  Pursuing as PursuingAction,
  Chasing as ChasingAction,
  Hunting as HuntingAction,
  Searching as SearchingAction2,
  Looking as LookingAction3,
  Finding as FindingAction2,
  Discovering as DiscoveringAction,
  Exploring as ExploringAction2,
  Investigating as InvestigatingAction3,
  Researching as ResearchingAction2,
  Studying as StudyingAction3,
  Learning as LearningAction2,
  Teaching as TeachingAction,
  Educating,
  Instructing,
  Training as TrainingAction2,
  Coaching,
  Mentoring,
  Guiding,
  Leading,
  Directing,
  Commanding as CommandingAction,
  Ordering as OrderingAction,
  Requesting as RequestingAction2,
  Asking as AskingAction,
  Demanding as DemandingAction2,
  Requiring as RequiringAction,
  Needing as NeedingAction,
  Wanting as WantingAction2,
  Desiring as DesiringAction2,
  Wishing as WishingAction2,
  Hoping as HopingAction2,
  Expecting as ExpectingAction2,
  Anticipating as AnticipatingAction2,
  Awaiting,
  Waiting,
  Delaying as DelayingAction,
  Postponing,
  Procrastinating,
  Hesitating,
  Doubting,
  Questioning as QuestioningAction,
  Wondering,
  Thinking as ThinkingAction,
  Pondering,
  Contemplating,
  Reflecting,
  Meditating,
  Concentrating as ConcentratingAction,
  Focusing as FocusingAction,
  Attending,
  Listening,
  Hearing,
  Overhearing,
  Eavesdropping,
  Ignoring,
  Disregarding,
  Overlooking,
  Missing,
  Forgetting,
  Remembering as RememberingAction,
  Recalling as RecallingAction,
  Reminding as RemindingAction,
  Noting as NotingAction,
  Recording as RecordingAction,
  Documenting,
  Logging,
  Tracking as TrackingAction2,
  Monitoring as MonitoringAction2,
  Observing as ObservingAction2,
  Watching as WatchingAction2,
  Viewing as ViewingAction2,
  Seeing as SeeingAction2,
  Looking as LookingAction4,
  Examining as ExaminingAction2,
  Inspecting as InspectingAction2,
  Checking as CheckingAction2,
  Testing as TestingAction2,
  Verifying as VerifyingAction,
  Validating as ValidatingAction,
  Confirming as ConfirmingAction,
  Approving as ApprovingAction,
  Accepting as AcceptingAction,
  Agreeing as AgreeingAction,
  Consenting as ConsentingAction,
  Permitting as PermittingAction,
  Allowing as AllowingAction,
  Enabling as EnablingAction,
  Activating as ActivatingAction,
  Turning as TurningAction,
  On as OnAction,
  Off as OffAction,
  Starting as StartingAction,
  Stopping as StoppingAction2,
  Pausing as PausingAction2,
  Resuming as ResumingAction,
  Continuing as ContinuingAction,
  Proceeding,
  Advancing,
  Progressing,
  Moving as MovingAction2,
  Going as GoingAction,
  Coming as ComingAction,
  Arriving as ArrivingAction,
  Departing as DepartingAction,
  Leaving as LeavingAction,
  Returning as ReturningAction,
  Staying,
  Remaining,
  Lingering,
  Dwelling,
  Residing,
  Living as LivingAction,
  Inhabiting,
  Occupying,
  Settling,
  Establishing,
  Founding,
  Creating as CreatingAction2,
  Building as BuildingAction3,
  Constructing as ConstructingAction,
  Developing as DevelopingAction,
  Growing as GrowingAction,
  Expanding as ExpandingAction4,
  Increasing as IncreasingAction,
  Multiplying,
  Doubling,
  Tripling,
  Quadrupling,
  Halving,
  Reducing as ReducingAction,
  Decreasing as DecreasingAction,
  Shrinking as ShrinkingAction,
  Contracting as ContractingAction,
  Compressing as CompressingAction2,
  Squashing,
  Flattening,
  Crushing as CrushingAction,
  Breaking as BreakingAction2,
  Cracking,
  Splitting as SplittingAction,
  Tearing,
  Ripping,
  Cutting as CuttingAction,
  Slicing as SlicingAction,
  Chopping as ChoppingAction,
  Dicing as DicingAction,
  Mincing as MincingAction,
  Grinding as GrindingAction,
  Crushing as CrushingAction2,
  Pressing as PressingAction,
  Squeezing as SqueezingAction,
  Pinching,
  Grabbing,
  Grasping as GraspingAction,
  Holding as HoldingAction,
  Gripping,
  Clutching,
  Clinging,
  Hugging,
  Embracing,
  Cuddling,
  Snuggling,
  Kissing,
  Pecking,
  Smooching,
  Making as MakingAction2,
  Out,
  Necking,
  Petting,
  Fondling,
  Caressing,
  Stroking,
  Rubbing,
  Massaging,
  Kneading,
  Patting,
  Tapping,
  Knocking,
  Banging,
  Hammering,
  Pounding,
  Beating,
  Hitting,
  Striking,
  Slapping,
  Punching,
  Kicking,
  Stomping,
  Stepping,
  Walking as WalkingAction2,
  Marching,
  Striding,
  Strolling,
  Wandering,
  Roaming,
  Rambling,
  Hiking,
  Trekking,
  Climbing as ClimbingAction,
  Ascending as AscendingAction,
  Descending as DescendingAction,
  Rising as RisingAction,
  Falling as FallingAction,
  Dropping as DroppingAction,
  Plummeting,
  Diving as DivingAction,
  Plunging,
  Sinking,
  Floating,
  Swimming as SwimmingAction,
  Wading,
  Splashing,
  Surfing,
  Sailing
} from 'lucide-react';

// Dropdown Context
interface DropdownContextType {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  trigger: string;
  placement: string;
  offset: number;
  closeOnSelect: boolean;
  disabled: boolean;
}

const DropdownContext = createContext<DropdownContextType | undefined>(undefined);

export const useDropdown = () => {
  const context = useContext(DropdownContext);
  if (!context) {
    throw new Error('useDropdown must be used within a DropdownProvider');
  }
  return context;
};

// Dropdown Provider
interface DropdownProviderProps {
  children: React.ReactNode;
  trigger?: 'click' | 'hover' | 'focus' | 'manual';
  placement?: 'bottom' | 'top' | 'left' | 'right' | 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end' | 'left-start' | 'left-end' | 'right-start' | 'right-end';
  offset?: number;
  closeOnSelect?: boolean;
  disabled?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export const DropdownProvider: React.FC<DropdownProviderProps> = ({
  children,
  trigger = 'click',
  placement = 'bottom-start',
  offset = 4,
  closeOnSelect = true,
  disabled = false,
  defaultOpen = false,
  onOpenChange,
}) => {
  const [isOpen, setIsOpenState] = useState(defaultOpen);

  const setIsOpen = (open: boolean) => {
    if (disabled) return;
    setIsOpenState(open);
    onOpenChange?.(open);
  };

  return (
    <DropdownContext.Provider
      value={{
        isOpen,
        setIsOpen,
        trigger,
        placement,
        offset,
        closeOnSelect,
        disabled,
      }}
    >
      {children}
    </DropdownContext.Provider>
  );
};

// Base Dropdown Component
interface DropdownProps {
  children: React.ReactNode;
  className?: string;
}

export const Dropdown: React.FC<DropdownProps> = ({ children, className }) => {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { isOpen, setIsOpen, trigger } = useDropdown();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, setIsOpen]);

  return (
    <div
      ref={dropdownRef}
      className={cn('relative inline-block', className)}
    >
      {children}
    </div>
  );
};

// Dropdown Trigger
interface DropdownTriggerProps {
  children: React.ReactNode;
  asChild?: boolean;
  className?: string;
}

export const DropdownTrigger = forwardRef<HTMLButtonElement, DropdownTriggerProps>(
  ({ children, asChild = false, className, ...props }, ref) => {
    const { isOpen, setIsOpen, trigger, disabled } = useDropdown();

    const handleClick = () => {
      if (trigger === 'click') {
        setIsOpen(!isOpen);
      }
    };

    const handleMouseEnter = () => {
      if (trigger === 'hover') {
        setIsOpen(true);
      }
    };

    const handleMouseLeave = () => {
      if (trigger === 'hover') {
        setIsOpen(false);
      }
    };

    const handleFocus = () => {
      if (trigger === 'focus') {
        setIsOpen(true);
      }
    };

    const handleBlur = () => {
      if (trigger === 'focus') {
        setIsOpen(false);
      }
    };

    if (asChild) {
      return React.cloneElement(children as React.ReactElement, {
        onClick: handleClick,
        onMouseEnter: handleMouseEnter,
        onMouseLeave: handleMouseLeave,
        onFocus: handleFocus,
        onBlur: handleBlur,
        disabled,
        'aria-expanded': isOpen,
        'aria-haspopup': true,
      });
    }

    return (
      <button
        ref={ref}
        type="button"
        className={cn(
          'inline-flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium',
          'border border-gray-300 rounded-md bg-white text-gray-700',
          'hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          isOpen && 'bg-gray-50',
          className
        )}
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        disabled={disabled}
        aria-expanded={isOpen}
        aria-haspopup={true}
        {...props}
      >
        {children}
      </button>
    );
  }
);

DropdownTrigger.displayName = 'DropdownTrigger';

// Dropdown Content
interface DropdownContentProps {
  children: React.ReactNode;
  className?: string;
  portal?: boolean;
  sideOffset?: number;
  align?: 'start' | 'center' | 'end';
  side?: 'top' | 'right' | 'bottom' | 'left';
}

export const DropdownContent = forwardRef<HTMLDivElement, DropdownContentProps>(
  ({ children, className, portal = false, sideOffset = 4, align = 'start', side = 'bottom', ...props }, ref) => {
    const { isOpen, placement } = useDropdown();
    const contentRef = useRef<HTMLDivElement>(null);

    if (!isOpen) return null;

    const content = (
      <div
        ref={ref || contentRef}
        className={cn(
          'absolute z-50 min-w-[8rem] overflow-hidden rounded-md border bg-white p-1 shadow-lg',
          'animate-in fade-in-0 zoom-in-95',
          placement.includes('top') && 'animate-in slide-in-from-bottom-2',
          placement.includes('bottom') && 'animate-in slide-in-from-top-2',
          placement.includes('left') && 'animate-in slide-in-from-right-2',
          placement.includes('right') && 'animate-in slide-in-from-left-2',
          // Positioning based on placement
          placement === 'bottom' && 'top-full left-1/2 -translate-x-1/2',
          placement === 'bottom-start' && 'top-full left-0',
          placement === 'bottom-end' && 'top-full right-0',
          placement === 'top' && 'bottom-full left-1/2 -translate-x-1/2',
          placement === 'top-start' && 'bottom-full left-0',
          placement === 'top-end' && 'bottom-full right-0',
          placement === 'left' && 'right-full top-1/2 -translate-y-1/2',
          placement === 'left-start' && 'right-full top-0',
          placement === 'left-end' && 'right-full bottom-0',
          placement === 'right' && 'left-full top-1/2 -translate-y-1/2',
          placement === 'right-start' && 'left-full top-0',
          placement === 'right-end' && 'left-full bottom-0',
          className
        )}
        style={{
          marginTop: placement.includes('bottom') ? sideOffset : undefined,
          marginBottom: placement.includes('top') ? sideOffset : undefined,
          marginLeft: placement.includes('right') ? sideOffset : undefined,
          marginRight: placement.includes('left') ? sideOffset : undefined,
        }}
        {...props}
      >
        {children}
      </div>
    );

    if (portal && typeof window !== 'undefined') {
      return createPortal(content, document.body);
    }

    return content;
  }
);

DropdownContent.displayName = 'DropdownContent';

// Dropdown Item
interface DropdownItemProps {
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
  destructive?: boolean;
  icon?: React.ReactNode;
  shortcut?: string;
  onClick?: () => void;
  asChild?: boolean;
}

export const DropdownItem = forwardRef<HTMLDivElement, DropdownItemProps>(
  ({ children, className, disabled = false, destructive = false, icon, shortcut, onClick, asChild = false, ...props }, ref) => {
    const { setIsOpen, closeOnSelect } = useDropdown();

    const handleClick = () => {
      if (disabled) return;
      onClick?.();
      if (closeOnSelect) {
        setIsOpen(false);
      }
    };

    if (asChild) {
      return React.cloneElement(children as React.ReactElement, {
        onClick: handleClick,
        className: cn(
          'relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none',
          'focus:bg-gray-100 focus:text-gray-900',
          disabled && 'pointer-events-none opacity-50',
          destructive && 'text-red-600 focus:bg-red-50 focus:text-red-900',
          className
        ),
        disabled,
      });
    }

    return (
      <div
        ref={ref}
        className={cn(
          'relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none',
          'hover:bg-gray-100 hover:text-gray-900 focus:bg-gray-100 focus:text-gray-900',
          disabled && 'pointer-events-none opacity-50',
          destructive && 'text-red-600 hover:bg-red-50 hover:text-red-900 focus:bg-red-50 focus:text-red-900',
          className
        )}
        onClick={handleClick}
        {...props}
      >
        {icon && <span className="mr-2 h-4 w-4">{icon}</span>}
        <span className="flex-1">{children}</span>
        {shortcut && (
          <span className="ml-auto text-xs tracking-widest opacity-60">
            {shortcut}
          </span>
        )}
      </div>
    );
  }
);

DropdownItem.displayName = 'DropdownItem';

// Dropdown Separator
interface DropdownSeparatorProps {
  className?: string;
}

export const DropdownSeparator = forwardRef<HTMLDivElement, DropdownSeparatorProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('-mx-1 my-1 h-px bg-gray-200', className)}
      {...props}
    />
  )
);

DropdownSeparator.displayName = 'DropdownSeparator';

// Dropdown Label
interface DropdownLabelProps {
  children: React.ReactNode;
  className?: string;
}

export const DropdownLabel = forwardRef<HTMLDivElement, DropdownLabelProps>(
  ({ children, className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('px-2 py-1.5 text-sm font-semibold text-gray-900', className)}
      {...props}
    >
      {children}
    </div>
  )
);

DropdownLabel.displayName = 'DropdownLabel';

// Dropdown Group
interface DropdownGroupProps {
  children: React.ReactNode;
  className?: string;
}

export const DropdownGroup = forwardRef<HTMLDivElement, DropdownGroupProps>(
  ({ children, className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('overflow-hidden p-1', className)}
      {...props}
    >
      {children}
    </div>
  )
);

DropdownGroup.displayName = 'DropdownGroup';

// Dropdown Sub
interface DropdownSubProps {
  children: React.ReactNode;
  className?: string;
}

export const DropdownSub: React.FC<DropdownSubProps> = ({ children, className }) => {
  return (
    <div className={cn('relative', className)}>
      {children}
    </div>
  );
};

// Dropdown Sub Trigger
interface DropdownSubTriggerProps {
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
}

export const DropdownSubTrigger = forwardRef<HTMLDivElement, DropdownSubTriggerProps>(
  ({ children, className, icon, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none',
        'hover:bg-gray-100 focus:bg-gray-100',
        className
      )}
      {...props}
    >
      {icon && <span className="mr-2 h-4 w-4">{icon}</span>}
      <span className="flex-1">{children}</span>
      <ChevronRight className="ml-auto h-4 w-4" />
    </div>
  )
);

DropdownSubTrigger.displayName = 'DropdownSubTrigger';

// Dropdown Sub Content
interface DropdownSubContentProps {
  children: React.ReactNode;
  className?: string;
}

export const DropdownSubContent = forwardRef<HTMLDivElement, DropdownSubContentProps>(
  ({ children, className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'absolute left-full top-0 z-50 min-w-[8rem] overflow-hidden rounded-md border bg-white p-1 shadow-lg',
        'animate-in fade-in-0 zoom-in-95 slide-in-from-left-1',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
);

DropdownSubContent.displayName = 'DropdownSubContent';

// Action Dropdown
interface ActionDropdownProps {
  trigger?: React.ReactNode;
  actions: Array<{
    label: string;
    icon?: React.ReactNode;
    onClick: () => void;
    destructive?: boolean;
    disabled?: boolean;
    shortcut?: string;
  }>;
  className?: string;
}

export const ActionDropdown: React.FC<ActionDropdownProps> = ({
  trigger,
  actions,
  className,
}) => {
  return (
    <DropdownProvider>
      <Dropdown className={className}>
        <DropdownTrigger asChild>
          {trigger || (
            <button className="p-1 rounded hover:bg-gray-100">
              <MoreHorizontal className="h-4 w-4" />
            </button>
          )}
        </DropdownTrigger>
        <DropdownContent>
          {actions.map((action, index) => (
            <DropdownItem
              key={index}
              icon={action.icon}
              onClick={action.onClick}
              destructive={action.destructive}
              disabled={action.disabled}
              shortcut={action.shortcut}
            >
              {action.label}
            </DropdownItem>
          ))}
        </DropdownContent>
      </Dropdown>
    </DropdownProvider>
  );
};

// User Dropdown
interface UserDropdownProps {
  user: {
    name: string;
    email: string;
    avatar?: string;
    role?: string;
  };
  actions?: Array<{
    label: string;
    icon?: React.ReactNode;
    onClick: () => void;
    destructive?: boolean;
  }>;
  className?: string;
}

export const UserDropdown: React.FC<UserDropdownProps> = ({
  user,
  actions = [],
  className,
}) => {
  const defaultActions = [
    {
      label: 'Profile',
      icon: <User className="h-4 w-4" />,
      onClick: () => console.log('Profile clicked'),
    },
    {
      label: 'Settings',
      icon: <Settings className="h-4 w-4" />,
      onClick: () => console.log('Settings clicked'),
    },
    {
      label: 'Sign out',
      icon: <LogOut className="h-4 w-4" />,
      onClick: () => console.log('Sign out clicked'),
      destructive: true,
    },
  ];

  const allActions = [...actions, ...defaultActions];

  return (
    <DropdownProvider>
      <Dropdown className={className}>
        <DropdownTrigger asChild>
          <button className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100">
            {user.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className="h-8 w-8 rounded-full"
              />
            ) : (
              <div className="h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center">
                <User className="h-4 w-4 text-gray-600" />
              </div>
            )}
            <div className="text-left">
              <div className="text-sm font-medium">{user.name}</div>
              {user.role && (
                <div className="text-xs text-gray-500">{user.role}</div>
              )}
            </div>
            <ChevronDown className="h-4 w-4 text-gray-400" />
          </button>
        </DropdownTrigger>
        <DropdownContent className="w-56">
          <DropdownLabel>
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none">{user.name}</p>
              <p className="text-xs leading-none text-gray-500">{user.email}</p>
            </div>
          </DropdownLabel>
          <DropdownSeparator />
          {allActions.map((action, index) => (
            <DropdownItem
              key={index}
              icon={action.icon}
              onClick={action.onClick}
              destructive={action.destructive}
            >
              {action.label}
            </DropdownItem>
          ))}
        </DropdownContent>
      </Dropdown>
    </DropdownProvider>
  );
};

// Menu Dropdown
interface MenuDropdownProps {
  trigger?: React.ReactNode;
  items: Array<{
    type: 'item' | 'separator' | 'label' | 'group';
    label?: string;
    icon?: React.ReactNode;
    onClick?: () => void;
    destructive?: boolean;
    disabled?: boolean;
    shortcut?: string;
    items?: Array<any>; // For nested groups
  }>;
  className?: string;
}

export const MenuDropdown: React.FC<MenuDropdownProps> = ({
  trigger,
  items,
  className,
}) => {
  const renderItem = (item: any, index: number) => {
    switch (item.type) {
      case 'separator':
        return <DropdownSeparator key={index} />;
      case 'label':
        return <DropdownLabel key={index}>{item.label}</DropdownLabel>;
      case 'group':
        return (
          <DropdownGroup key={index}>
            {item.items?.map((subItem: any, subIndex: number) =>
              renderItem(subItem, subIndex)
            )}
          </DropdownGroup>
        );
      default:
        return (
          <DropdownItem
            key={index}
            icon={item.icon}
            onClick={item.onClick}
            destructive={item.destructive}
            disabled={item.disabled}
            shortcut={item.shortcut}
          >
            {item.label}
          </DropdownItem>
        );
    }
  };

  return (
    <DropdownProvider>
      <Dropdown className={className}>
        <DropdownTrigger asChild>
          {trigger || (
            <button className="p-2 rounded hover:bg-gray-100">
              <Menu className="h-4 w-4" />
            </button>
          )}
        </DropdownTrigger>
        <DropdownContent>
          {items.map((item, index) => renderItem(item, index))}
        </DropdownContent>
      </Dropdown>
    </DropdownProvider>
  );
};

// Context Menu (Right-click dropdown)
interface ContextMenuProps {
  children: React.ReactNode;
  items: Array<{
    label: string;
    icon?: React.ReactNode;
    onClick: () => void;
    destructive?: boolean;
    disabled?: boolean;
    shortcut?: string;
  }>;
  className?: string;
}

export const ContextMenu: React.FC<ContextMenuProps> = ({
  children,
  items,
  className,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const menuRef = useRef<HTMLDivElement>(null);

  const handleContextMenu = (event: React.MouseEvent) => {
    event.preventDefault();
    setPosition({ x: event.clientX, y: event.clientY });
    setIsOpen(true);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  return (
    <>
      <div onContextMenu={handleContextMenu} className={className}>
        {children}
      </div>
      {isOpen &&
        createPortal(
          <div
            ref={menuRef}
            className="fixed z-50 min-w-[8rem] overflow-hidden rounded-md border bg-white p-1 shadow-lg animate-in fade-in-0 zoom-in-95"
            style={{
              left: position.x,
              top: position.y,
            }}
          >
            {items.map((item, index) => (
              <div
                key={index}
                className={cn(
                  'relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none',
                  'hover:bg-gray-100 hover:text-gray-900 focus:bg-gray-100 focus:text-gray-900',
                  item.disabled && 'pointer-events-none opacity-50',
                  item.destructive &&
                    'text-red-600 hover:bg-red-50 hover:text-red-900 focus:bg-red-50 focus:text-red-900'
                )}
                onClick={() => {
                  if (!item.disabled) {
                    item.onClick();
                    setIsOpen(false);
                  }
                }}
              >
                {item.icon && <span className="mr-2 h-4 w-4">{item.icon}</span>}
                <span className="flex-1">{item.label}</span>
                {item.shortcut && (
                  <span className="ml-auto text-xs tracking-widest opacity-60">
                    {item.shortcut}
                  </span>
                )}
              </div>
            ))}
          </div>,
          document.body
        )}
    </>
  );
};

export default Dropdown;