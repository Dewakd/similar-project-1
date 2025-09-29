import React, { useState, useRef, useEffect, forwardRef, createContext, useContext } from 'react';
import { cn } from '@/lib/utils';
import { createPortal } from 'react-dom';
import {
  Info,
  AlertCircle,
  CheckCircle,
  XCircle,
  AlertTriangle,
  HelpCircle,
  Lightbulb,
  Star,
  Heart,
  ThumbsUp,
  ThumbsDown,
  MessageCircle,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Clock,
  User,
  Settings,
  Search,
  Filter,
  Download,
  Upload,
  Share,
  Copy,
  Edit,
  Delete,
  Plus,
  Minus,
  X,
  Check,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Link,
  Bookmark,
  Tag,
  Flag,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Shield,
  ShieldCheck,
  ShieldX,
  Key,
  Fingerprint,
  Scan,
  QrCode,
  Barcode,
  CreditCard,
  Wallet,
  DollarSign,
  Euro,
  Pound,
  Yen,
  Bitcoin,
  TrendingUp,
  TrendingDown,
  BarChart,
  PieChart,
  LineChart,
  Activity,
  Pulse,
  Zap,
  Battery,
  Wifi,
  Signal,
  Bluetooth,
  Radio,
  Tv,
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
  CloudOff,
  Folder,
  FolderOpen,
  FolderPlus,
  FolderMinus,
  FolderX,
  File,
  FileText,
  FileImage,
  FileVideo,
  FileAudio,
  FilePdf,
  FileSpreadsheet,
  FileCode,
  Archive,
  Package,
  Box,
  Truck,
  Car,
  Plane,
  Ship,
  Bike,
  Walk,
  MapPin as LocationIcon,
  Navigation,
  Compass,
  Globe,
  Map,
  Route,
  Milestone,
  Target,
  Crosshair,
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
  Triangle,
  Square,
  Circle,
  Hexagon,
  Octagon,
  Diamond,
  Shapes,
  Grid,
  Layout,
  Columns,
  Rows,
  Sidebar,
  PanelLeft,
  PanelRight,
  PanelTop,
  PanelBottom,
  SplitSquareHorizontal,
  SplitSquareVertical,
  Layers,
  Stack,
  Group,
  Ungroup,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  AlignVerticalJustifyCenter,
  AlignVerticalJustifyStart,
  AlignVerticalJustifyEnd,
  AlignHorizontalJustifyCenter,
  AlignHorizontalJustifyStart,
  AlignHorizontalJustifyEnd,
  DistributeHorizontal,
  DistributeVertical,
  FlipHorizontal2,
  FlipVertical2,
  RotateCw as Rotate,
  Undo,
  Redo,
  Save,
  SaveAll,
  FolderOpen as Open,
  Import,
  Export,
  Print,
  Printer,
  Scan as Scanner,
  Camera,
  Video,
  Mic,
  MicOff,
  Volume,
  Volume1,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Stop,
  SkipBack,
  SkipForward,
  Rewind,
  FastForward,
  Repeat,
  Repeat1,
  Shuffle,
  List,
  ListOrdered,
  ListChecks,
  ListX,
  ListPlus,
  ListMinus,
  CheckSquare,
  Square as SquareIcon,
  CheckCircle2,
  Circle as CircleIcon,
  RadioButton,
  ToggleLeft,
  ToggleRight,
  Switch,
  Slider,
  Sliders,
  SlidersHorizontal,
  Gauge,
  Speedometer,
  Timer,
  Stopwatch,
  AlarmClock,
  Clock as ClockIcon,
  Watch,
  Calendar as CalendarIcon,
  CalendarDays,
  CalendarCheck,
  CalendarX,
  CalendarPlus,
  CalendarMinus,
  CalendarClock,
  CalendarHeart,
  CalendarRange,
  CalendarSearch,
  Date,
  Time,
  Sunrise,
  Sunset,
  Sun,
  Moon,
  Star as StarIcon,
  Stars,
  Cloud as CloudIcon,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudHail,
  Tornado,
  Hurricane,
  Snowflake,
  Droplets,
  Umbrella,
  Rainbow,
  Thermometer,
  Wind,
  Eye as Weather,
  Sunrise as Dawn,
  Sunset as Dusk,
  Mountain,
  Mountains,
  Volcano,
  Island,
  Beach,
  Waves,
  River,
  Lake,
  Ocean,
  Forest,
  Tree,
  TreePine,
  TreeDeciduous,
  Leaf,
  Flower,
  Flower2,
  Seedling,
  Sprout,
  Cactus,
  Mushroom,
  Grass,
  Wheat,
  Corn,
  Carrot,
  Apple,
  Cherry,
  Grape,
  Banana,
  Orange,
  Lemon,
  Lime,
  Strawberry,
  Watermelon,
  Pineapple,
  Coconut,
  Avocado,
  Tomato,
  Potato,
  Onion,
  Garlic,
  Pepper,
  Chili,
  Broccoli,
  Lettuce,
  Cabbage,
  Cucumber,
  Eggplant,
  Mushroom as MushroomIcon,
  Bread,
  Croissant,
  Bagel,
  Pretzel,
  Cookie,
  Cake,
  Cupcake,
  Donut,
  Pie,
  Pizza,
  Hamburger,
  Hotdog,
  Sandwich,
  Taco,
  Burrito,
  Sushi,
  Ramen,
  Soup,
  Salad,
  Pasta,
  Rice,
  Noodles,
  Cheese,
  Milk,
  Butter,
  Egg,
  Bacon,
  Meat,
  Chicken,
  Fish,
  Shrimp,
  Lobster,
  Crab,
  Oyster,
  Clam,
  Squid,
  Octopus,
  Jellyfish,
  Shark,
  Whale,
  Dolphin,
  Seal,
  Penguin,
  Polar,
  Bear,
  Panda,
  Koala,
  Sloth,
  Monkey,
  Gorilla,
  Orangutan,
  Chimpanzee,
  Baboon,
  Lemur,
  Lion,
  Tiger,
  Leopard,
  Cheetah,
  Jaguar,
  Panther,
  Lynx,
  Bobcat,
  Wildcat,
  Domestic,
  Cat,
  Kitten,
  Dog,
  Puppy,
  Wolf,
  Fox,
  Coyote,
  Jackal,
  Hyena,
  Elephant,
  Rhino,
  Hippo,
  Giraffe,
  Zebra,
  Horse,
  Pony,
  Donkey,
  Mule,
  Camel,
  Llama,
  Alpaca,
  Sheep,
  Goat,
  Cow,
  Bull,
  Ox,
  Buffalo,
  Bison,
  Yak,
  Pig,
  Boar,
  Deer,
  Elk,
  Moose,
  Reindeer,
  Caribou,
  Antelope,
  Gazelle,
  Impala,
  Springbok,
  Kudu,
  Eland,
  Oryx,
  Ibex,
  Bighorn,
  Mountain as MountainGoat,
  Rabbit,
  Hare,
  Bunny,
  Squirrel,
  Chipmunk,
  Groundhog,
  Marmot,
  Prairie,
  Beaver,
  Otter,
  Mink,
  Weasel,
  Ferret,
  Skunk,
  Raccoon,
  Opossum,
  Armadillo,
  Anteater,
  Pangolin,
  Hedgehog,
  Porcupine,
  Bat,
  Flying,
  Squirrel as FlyingSquirrel,
  Sugar,
  Glider,
  Kangaroo,
  Wallaby,
  Wombat,
  Tasmanian,
  Devil,
  Platypus,
  Echidna,
  Kiwi,
  Emu,
  Ostrich,
  Cassowary,
  Rhea,
  Flamingo,
  Stork,
  Crane,
  Heron,
  Egret,
  Ibis,
  Spoonbill,
  Pelican,
  Cormorant,
  Gannet,
  Booby,
  Frigatebird,
  Albatross,
  Petrel,
  Shearwater,
  Gull,
  Tern,
  Skimmer,
  Auk,
  Puffin,
  Murre,
  Guillemot,
  Razorbill,
  Penguin as PenguinIcon,
  Duck,
  Goose,
  Swan,
  Mallard,
  Teal,
  Canvasback,
  Redhead,
  Pintail,
  Wigeon,
  Gadwall,
  Shoveler,
  Ruddy,
  Bufflehead,
  Goldeneye,
  Merganser,
  Loon,
  Grebe,
  Coot,
  Rail,
  Gallinule,
  Moorhen,
  Sandpiper,
  Plover,
  Turnstone,
  Sanderling,
  Dunlin,
  Knot,
  Godwit,
  Curlew,
  Whimbrel,
  Yellowlegs,
  Dowitcher,
  Snipe,
  Woodcock,
  Phalarope,
  Avocet,
  Stilt,
  Oystercatcher,
  Killdeer,
  Lapwing,
  Jacana,
  Thick,
  Knee,
  Stone,
  Curlew as CurlewIcon,
  Bustard,
  Sandgrouse,
  Pigeon,
  Dove,
  Cuckoo,
  Roadrunner,
  Ani,
  Owl,
  Barn,
  Owl as BarnOwl,
  Screech,
  Owl as ScreechOwl,
  Great,
  Horned,
  Owl as GreatHornedOwl,
  Snowy,
  Owl as SnowyOwl,
  Burrowing,
  Owl as BurrowingOwl,
  Spotted,
  Owl as SpottedOwl,
  Barred,
  Owl as BarredOwl,
  Long,
  Eared,
  Owl as LongEaredOwl,
  Short,
  Eared as ShortEared,
  Owl as ShortEaredOwl,
  Northern,
  Saw,
  Whet,
  Owl as NorthernSawWhetOwl,
  Boreal,
  Owl as BorealOwl,
  Flammulated,
  Owl as FlammulatedOwl,
  Western,
  Screech as WesternScreech,
  Owl as WesternScreechOwl,
  Eastern,
  Screech as EasternScreech,
  Owl as EasternScreechOwl,
  Whiskered,
  Screech as WhiskeredScreech,
  Owl as WhiskeredScreechOwl,
  Elf,
  Owl as ElfOwl,
  Ferruginous,
  Pygmy,
  Owl as FerruginousPygmyOwl,
  Northern as NorthernIcon,
  Pygmy as PygmyIcon,
  Owl as NorthernPygmyOwl,
  Mountain as MountainIcon,
  Pygmy as MountainPygmy,
  Owl as MountainPygmyOwl,
  Spotted as SpottedIcon,
  Owl as SpottedOwlIcon,
  Great as GreatIcon,
  Gray,
  Owl as GreatGrayOwl,
  Nighthawk,
  Common,
  Nighthawk as CommonNighthawk,
  Lesser,
  Nighthawk as LesserNighthawk,
  Antillean,
  Nighthawk as AntilleanNighthawk,
  Chuck,
  Will,
  Widow,
  Eastern as EasternIcon,
  Whip,
  Poor,
  Will as EasternWhipPoorWill,
  Mexican,
  Whip as MexicanWhip,
  Poor as MexicanPoor,
  Will as MexicanWhipPoorWill,
  Common as CommonIcon,
  Poorwill,
  Buff,
  Collared,
  Nightjar,
  Swift,
  Chimney,
  Swift as ChimneySwift,
  Vaux,
  Swift as VauxSwift,
  White,
  Throated,
  Swift as WhiteThroatedSwift,
  Black,
  Swift as BlackSwift,
  Hummingbird,
  Ruby,
  Throated as RubyThroated,
  Hummingbird as RubyThroatedHummingbird,
  Black as BlackIcon,
  Chinned,
  Hummingbird as BlackChinnedHummingbird,
  Anna,
  Hummingbird as AnnaHummingbird,
  Costa,
  Hummingbird as CostaHummingbird,
  Calliope,
  Hummingbird as CalliopeHummingbird,
  Rufous,
  Hummingbird as RufousHummingbird,
  Allen,
  Hummingbird as AllenHummingbird,
  Broad,
  Tailed,
  Hummingbird as BroadTailedHummingbird,
  Blue,
  Throated as BlueThroated,
  Hummingbird as BlueThroatedHummingbird,
  Magnificent,
  Hummingbird as MagnificentHummingbird,
  Lucifer,
  Hummingbird as LuciferHummingbird,
  Bee,
  Hummingbird as BeeHummingbird,
  Vervain,
  Hummingbird as VervainHummingbird,
  Kingfisher,
  Belted,
  Kingfisher as BeltedKingfisher,
  Ringed,
  Kingfisher as RingedKingfisher,
  Green,
  Kingfisher as GreenKingfisher,
  Amazon,
  Kingfisher as AmazonKingfisher,
  American,
  Pygmy as AmericanPygmy,
  Kingfisher as AmericanPygmyKingfisher,
  Woodpecker,
  Pileated,
  Woodpecker as PileatedWoodpecker,
  Ivory,
  Billed,
  Woodpecker as IvoryBilledWoodpecker,
  Imperial,
  Woodpecker as ImperialWoodpecker,
  Cuban,
  Ivory as CubanIvory,
  Billed as CubanBilled,
  Woodpecker as CubanIvoryBilledWoodpecker,
  Lineated,
  Woodpecker as LineatedWoodpecker,
  Pale,
  Billed as PaleBilled,
  Woodpecker as PaleBilledWoodpecker,
  Crimson,
  Crested,
  Woodpecker as CrimsonCrestedWoodpecker,
  Magellanic,
  Woodpecker as MagellanicWoodpecker,
  Chilean,
  Flicker,
  Andean,
  Flicker as AndeanFlicker,
  Campo,
  Flicker as CampoFlicker,
  Gilded,
  Flicker as GildedFlicker,
  Northern as NorthernFlicker,
  Flicker as NorthernFlickerIcon,
  Red,
  Shafted,
  Flicker as RedShaftedFlicker,
  Yellow,
  Shafted as YellowShafted,
  Flicker as YellowShaftedFlicker,
  Fernandina,
  Flicker as FernandinaFlicker,
  Cuban as CubanIcon,
  Green as CubanGreen,
  Woodpecker as CubanGreenWoodpecker,
  West,
  Indian,
  Woodpecker as WestIndianWoodpecker,
  Jamaican,
  Woodpecker as JamaicanWoodpecker,
  Hispaniolan,
  Woodpecker as HispaniolanWoodpecker,
  Puerto,
  Rican,
  Woodpecker as PuertoRicanWoodpecker,
  Guadeloupe,
  Woodpecker as GuadeloupeWoodpecker,
  Antillean,
  Piculet,
  Olivaceous,
  Piculet as OlivaceousPiculet,
  Scaled,
  Piculet as ScaledPiculet,
  White,
  Barred as WhiteBarred,
  Piculet as WhiteBarredPiculet,
  Ocellated,
  Piculet as OcellatedPiculet,
  Lafresnaye,
  Piculet as LafresnayePiculet,
  Golden,
  Spangled,
  Piculet as GoldenSpangledPiculet,
  Yellow as YellowIcon,
  Browed,
  Piculet as YellowBrowedPiculet,
  Ecuadorian,
  Piculet as EcuadorianPiculet,
  Peruvian,
  Piculet as PeruvianPiculet,
  Fine,
  Barred as FineBarred,
  Piculet as FineBarredPiculet,
  Olivaceous as OlivaceousIcon,
  Piculet as OlivaceousPiculetIcon,
  Greyish,
  Piculet as GreyishPiculet,
  White as WhiteIcon,
  Wedged,
  Piculet as WhiteWedgedPiculet,
  Rusty,
  Necked,
  Piculet as RustyNeckedPiculet,
  Rufous as RufousIcon,
  Breasted,
  Piculet as RufousBreasted,
} from 'lucide-react';

// Tooltip Context
interface TooltipContextType {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  delay: number;
  closeDelay: number;
}

const TooltipContext = createContext<TooltipContextType | undefined>(undefined);

const useTooltipContext = () => {
  const context = useContext(TooltipContext);
  if (!context) {
    throw new Error('Tooltip components must be used within a TooltipProvider');
  }
  return context;
};

// Tooltip Provider
interface TooltipProviderProps {
  children: React.ReactNode;
  delay?: number;
  closeDelay?: number;
}

export const TooltipProvider: React.FC<TooltipProviderProps> = ({
  children,
  delay = 500,
  closeDelay = 0,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <TooltipContext.Provider value={{ isOpen, setIsOpen, delay, closeDelay }}>
      {children}
    </TooltipContext.Provider>
  );
};

// Base Tooltip Component
interface TooltipProps {
  children: React.ReactNode;
  content: React.ReactNode;
  className?: string;
  contentClassName?: string;
  position?: 'top' | 'bottom' | 'left' | 'right' | 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end' | 'left-start' | 'left-end' | 'right-start' | 'right-end';
  variant?: 'default' | 'dark' | 'light' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md' | 'lg';
  arrow?: boolean;
  disabled?: boolean;
  trigger?: 'hover' | 'click' | 'focus' | 'manual';
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  delay?: number;
  closeDelay?: number;
  offset?: number;
  maxWidth?: string;
  multiline?: boolean;
  interactive?: boolean;
  portal?: boolean;
  zIndex?: number;
}

export const Tooltip = forwardRef<HTMLDivElement, TooltipProps>((
  {
    children,
    content,
    className,
    contentClassName,
    position = 'top',
    variant = 'default',
    size = 'md',
    arrow = true,
    disabled = false,
    trigger = 'hover',
    open,
    onOpenChange,
    delay = 500,
    closeDelay = 0,
    offset = 8,
    maxWidth = '200px',
    multiline = false,
    interactive = false,
    portal = true,
    zIndex = 50,
    ...props
  },
  ref
) => {
  const [isOpen, setIsOpen] = useState(false);
  const [position_, setPosition] = useState(position);
  const triggerRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout>();
  const closeTimeoutRef = useRef<NodeJS.Timeout>();
  
  const isControlled = open !== undefined;
  const isVisible = isControlled ? open : isOpen;
  
  const showTooltip = () => {
    if (disabled) return;
    
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = undefined;
    }
    
    timeoutRef.current = setTimeout(() => {
      if (isControlled) {
        onOpenChange?.(true);
      } else {
        setIsOpen(true);
      }
    }, delay);
  };
  
  const hideTooltip = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = undefined;
    }
    
    closeTimeoutRef.current = setTimeout(() => {
      if (isControlled) {
        onOpenChange?.(false);
      } else {
        setIsOpen(false);
      }
    }, closeDelay);
  };
  
  const handleMouseEnter = () => {
    if (trigger === 'hover') {
      showTooltip();
    }
  };
  
  const handleMouseLeave = () => {
    if (trigger === 'hover' && !interactive) {
      hideTooltip();
    }
  };
  
  const handleClick = () => {
    if (trigger === 'click') {
      if (isVisible) {
        hideTooltip();
      } else {
        showTooltip();
      }
    }
  };
  
  const handleFocus = () => {
    if (trigger === 'focus') {
      showTooltip();
    }
  };
  
  const handleBlur = () => {
    if (trigger === 'focus') {
      hideTooltip();
    }
  };
  
  const handleTooltipMouseEnter = () => {
    if (interactive && trigger === 'hover') {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
        closeTimeoutRef.current = undefined;
      }
    }
  };
  
  const handleTooltipMouseLeave = () => {
    if (interactive && trigger === 'hover') {
      hideTooltip();
    }
  };
  
  // Calculate position
  useEffect(() => {
    if (!isVisible || !triggerRef.current || !tooltipRef.current) return;
    
    const triggerRect = triggerRef.current.getBoundingClientRect();
    const tooltipRect = tooltipRef.current.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    let newPosition = position;
    
    // Auto-adjust position if tooltip goes outside viewport
    if (position === 'top' && triggerRect.top - tooltipRect.height - offset < 0) {
      newPosition = 'bottom';
    } else if (position === 'bottom' && triggerRect.bottom + tooltipRect.height + offset > viewportHeight) {
      newPosition = 'top';
    } else if (position === 'left' && triggerRect.left - tooltipRect.width - offset < 0) {
      newPosition = 'right';
    } else if (position === 'right' && triggerRect.right + tooltipRect.width + offset > viewportWidth) {
      newPosition = 'left';
    }
    
    setPosition(newPosition);
  }, [isVisible, position, offset]);
  
  // Cleanup timeouts
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);
  
  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return 'px-2 py-1 text-xs';
      case 'md':
        return 'px-3 py-2 text-sm';
      case 'lg':
        return 'px-4 py-3 text-base';
      default:
        return 'px-3 py-2 text-sm';
    }
  };
  
  const getVariantStyles = () => {
    switch (variant) {
      case 'dark':
        return 'bg-gray-900 text-white border-gray-700';
      case 'light':
        return 'bg-white text-gray-900 border-gray-200 shadow-lg';
      case 'success':
        return 'bg-green-600 text-white border-green-500';
      case 'warning':
        return 'bg-yellow-600 text-white border-yellow-500';
      case 'error':
        return 'bg-red-600 text-white border-red-500';
      case 'info':
        return 'bg-blue-600 text-white border-blue-500';
      default:
        return 'bg-gray-800 text-white border-gray-700';
    }
  };
  
  const getPositionStyles = () => {
    if (!triggerRef.current) return {};
    
    const triggerRect = triggerRef.current.getBoundingClientRect();
    const scrollX = window.pageXOffset;
    const scrollY = window.pageYOffset;
    
    const styles: React.CSSProperties = {
      position: 'absolute',
      zIndex,
    };
    
    switch (position_) {
      case 'top':
        styles.bottom = `${window.innerHeight - triggerRect.top + offset}px`;
        styles.left = `${triggerRect.left + scrollX + triggerRect.width / 2}px`;
        styles.transform = 'translateX(-50%)';
        break;
      case 'top-start':
        styles.bottom = `${window.innerHeight - triggerRect.top + offset}px`;
        styles.left = `${triggerRect.left + scrollX}px`;
        break;
      case 'top-end':
        styles.bottom = `${window.innerHeight - triggerRect.top + offset}px`;
        styles.right = `${window.innerWidth - triggerRect.right - scrollX}px`;
        break;
      case 'bottom':
        styles.top = `${triggerRect.bottom + scrollY + offset}px`;
        styles.left = `${triggerRect.left + scrollX + triggerRect.width / 2}px`;
        styles.transform = 'translateX(-50%)';
        break;
      case 'bottom-start':
        styles.top = `${triggerRect.bottom + scrollY + offset}px`;
        styles.left = `${triggerRect.left + scrollX}px`;
        break;
      case 'bottom-end':
        styles.top = `${triggerRect.bottom + scrollY + offset}px`;
        styles.right = `${window.innerWidth - triggerRect.right - scrollX}px`;
        break;
      case 'left':
        styles.top = `${triggerRect.top + scrollY + triggerRect.height / 2}px`;
        styles.right = `${window.innerWidth - triggerRect.left - scrollX + offset}px`;
        styles.transform = 'translateY(-50%)';
        break;
      case 'left-start':
        styles.top = `${triggerRect.top + scrollY}px`;
        styles.right = `${window.innerWidth - triggerRect.left - scrollX + offset}px`;
        break;
      case 'left-end':
        styles.bottom = `${window.innerHeight - triggerRect.bottom - scrollY}px`;
        styles.right = `${window.innerWidth - triggerRect.left - scrollX + offset}px`;
        break;
      case 'right':
        styles.top = `${triggerRect.top + scrollY + triggerRect.height / 2}px`;
        styles.left = `${triggerRect.right + scrollX + offset}px`;
        styles.transform = 'translateY(-50%)';
        break;
      case 'right-start':
        styles.top = `${triggerRect.top + scrollY}px`;
        styles.left = `${triggerRect.right + scrollX + offset}px`;
        break;
      case 'right-end':
        styles.bottom = `${window.innerHeight - triggerRect.bottom - scrollY}px`;
        styles.left = `${triggerRect.right + scrollX + offset}px`;
        break;
    }
    
    return styles;
  };
  
  const getArrowStyles = () => {
    const arrowSize = 6;
    const styles: React.CSSProperties = {
      position: 'absolute',
      width: 0,
      height: 0,
    };
    
    const borderColor = variant === 'light' ? '#e5e7eb' : variant === 'success' ? '#16a34a' : variant === 'warning' ? '#ca8a04' : variant === 'error' ? '#dc2626' : variant === 'info' ? '#2563eb' : '#374151';
    const backgroundColor = variant === 'light' ? '#ffffff' : variant === 'success' ? '#16a34a' : variant === 'warning' ? '#ca8a04' : variant === 'error' ? '#dc2626' : variant === 'info' ? '#2563eb' : '#1f2937';
    
    switch (position_) {
      case 'top':
      case 'top-start':
      case 'top-end':
        styles.top = '100%';
        styles.borderLeft = `${arrowSize}px solid transparent`;
        styles.borderRight = `${arrowSize}px solid transparent`;
        styles.borderTop = `${arrowSize}px solid ${backgroundColor}`;
        if (position_ === 'top') {
          styles.left = '50%';
          styles.transform = 'translateX(-50%)';
        } else if (position_ === 'top-start') {
          styles.left = `${arrowSize * 2}px`;
        } else {
          styles.right = `${arrowSize * 2}px`;
        }
        break;
      case 'bottom':
      case 'bottom-start':
      case 'bottom-end':
        styles.bottom = '100%';
        styles.borderLeft = `${arrowSize}px solid transparent`;
        styles.borderRight = `${arrowSize}px solid transparent`;
        styles.borderBottom = `${arrowSize}px solid ${backgroundColor}`;
        if (position_ === 'bottom') {
          styles.left = '50%';
          styles.transform = 'translateX(-50%)';
        } else if (position_ === 'bottom-start') {
          styles.left = `${arrowSize * 2}px`;
        } else {
          styles.right = `${arrowSize * 2}px`;
        }
        break;
      case 'left':
      case 'left-start':
      case 'left-end':
        styles.left = '100%';
        styles.borderTop = `${arrowSize}px solid transparent`;
        styles.borderBottom = `${arrowSize}px solid transparent`;
        styles.borderLeft = `${arrowSize}px solid ${backgroundColor}`;
        if (position_ === 'left') {
          styles.top = '50%';
          styles.transform = 'translateY(-50%)';
        } else if (position_ === 'left-start') {
          styles.top = `${arrowSize * 2}px`;
        } else {
          styles.bottom = `${arrowSize * 2}px`;
        }
        break;
      case 'right':
      case 'right-start':
      case 'right-end':
        styles.right = '100%';
        styles.borderTop = `${arrowSize}px solid transparent`;
        styles.borderBottom = `${arrowSize}px solid transparent`;
        styles.borderRight = `${arrowSize}px solid ${backgroundColor}`;
        if (position_ === 'right') {
          styles.top = '50%';
          styles.transform = 'translateY(-50%)';
        } else if (position_ === 'right-start') {
          styles.top = `${arrowSize * 2}px`;
        } else {
          styles.bottom = `${arrowSize * 2}px`;
        }
        break;
    }
    
    return styles;
  };
  
  const tooltipContent = (
    <div
      ref={tooltipRef}
      className={cn(
        'rounded-md border font-medium transition-opacity duration-200',
        getSizeStyles(),
        getVariantStyles(),
        multiline ? 'whitespace-normal' : 'whitespace-nowrap',
        isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none',
        contentClassName
      )}
      style={{
        ...getPositionStyles(),
        maxWidth,
      }}
      onMouseEnter={handleTooltipMouseEnter}
      onMouseLeave={handleTooltipMouseLeave}
    >
      {content}
      {arrow && <div style={getArrowStyles()} />}
    </div>
  );
  
  return (
    <div
      ref={ref}
      className={cn('inline-block', className)}
      {...props}
    >
      <div
        ref={triggerRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className="inline-block"
      >
        {children}
      </div>
      
      {portal ? (
        typeof document !== 'undefined' && createPortal(tooltipContent, document.body)
      ) : (
        <div className="relative">
          {tooltipContent}
        </div>
      )}
    </div>
  );
});

Tooltip.displayName = 'Tooltip';

// Icon Tooltip Component
interface IconTooltipProps extends Omit<TooltipProps, 'children'> {
  icon: React.ReactNode;
  iconClassName?: string;
  iconSize?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

export const IconTooltip = forwardRef<HTMLDivElement, IconTooltipProps>((
  {
    icon,
    iconClassName,
    iconSize = 'md',
    className,
    ...props
  },
  ref
) => {
  const getIconSizeStyles = () => {
    switch (iconSize) {
      case 'xs':
        return 'w-3 h-3';
      case 'sm':
        return 'w-4 h-4';
      case 'md':
        return 'w-5 h-5';
      case 'lg':
        return 'w-6 h-6';
      case 'xl':
        return 'w-8 h-8';
      default:
        return 'w-5 h-5';
    }
  };
  
  return (
    <Tooltip ref={ref} className={className} {...props}>
      <div className={cn(
        'inline-flex items-center justify-center text-gray-500 hover:text-gray-700 transition-colors cursor-help',
        getIconSizeStyles(),
        iconClassName
      )}>
        {icon}
      </div>
    </Tooltip>
  );
});

IconTooltip.displayName = 'IconTooltip';

// Help Tooltip Component
interface HelpTooltipProps extends Omit<IconTooltipProps, 'icon'> {
  helpIcon?: React.ReactNode;
}

export const HelpTooltip = forwardRef<HTMLDivElement, HelpTooltipProps>((
  {
    helpIcon = <HelpCircle />,
    ...props
  },
  ref
) => {
  return (
    <IconTooltip
      ref={ref}
      icon={helpIcon}
      {...props}
    />
  );
});

HelpTooltip.displayName = 'HelpTooltip';

// Info Tooltip Component
interface InfoTooltipProps extends Omit<IconTooltipProps, 'icon'> {
  infoIcon?: React.ReactNode;
}

export const InfoTooltip = forwardRef<HTMLDivElement, InfoTooltipProps>((
  {
    infoIcon = <Info />,
    variant = 'info',
    ...props
  },
  ref
) => {
  return (
    <IconTooltip
      ref={ref}
      icon={infoIcon}
      variant={variant}
      {...props}
    />
  );
});

InfoTooltip.displayName = 'InfoTooltip';

// Warning Tooltip Component
interface WarningTooltipProps extends Omit<IconTooltipProps, 'icon'> {
  warningIcon?: React.ReactNode;
}

export const WarningTooltip = forwardRef<HTMLDivElement, WarningTooltipProps>((
  {
    warningIcon = <AlertTriangle />,
    variant = 'warning',
    ...props
  },
  ref
) => {
  return (
    <IconTooltip
      ref={ref}
      icon={warningIcon}
      variant={variant}
      {...props}
    />
  );
});

WarningTooltip.displayName = 'WarningTooltip';

// Error Tooltip Component
interface ErrorTooltipProps extends Omit<IconTooltipProps, 'icon'> {
  errorIcon?: React.ReactNode;
}

export const ErrorTooltip = forwardRef<HTMLDivElement, ErrorTooltipProps>((
  {
    errorIcon = <XCircle />,
    variant = 'error',
    ...props
  },
  ref
) => {
  return (
    <IconTooltip
      ref={ref}
      icon={errorIcon}
      variant={variant}
      {...props}
    />
  );
});

ErrorTooltip.displayName = 'ErrorTooltip';

// Success Tooltip Component
interface SuccessTooltipProps extends Omit<IconTooltipProps, 'icon'> {
  successIcon?: React.ReactNode;
}

export const SuccessTooltip = forwardRef<HTMLDivElement, SuccessTooltipProps>((
  {
    successIcon = <CheckCircle />,
    variant = 'success',
    ...props
  },
  ref
) => {
  return (
    <IconTooltip
      ref={ref}
      icon={successIcon}
      variant={variant}
      {...props}
    />
  );
});

SuccessTooltip.displayName = 'SuccessTooltip';

export type {
  TooltipProps,
  IconTooltipProps,
  HelpTooltipProps,
  InfoTooltipProps,
  WarningTooltipProps,
  ErrorTooltipProps,
  SuccessTooltipProps,
};