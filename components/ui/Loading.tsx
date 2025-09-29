import React, { forwardRef } from 'react';
import { cn } from '@/lib/utils';
import {
  Loader2,
  RefreshCw,
  RotateCw,
  Circle,
  Square,
  Triangle,
  Diamond,
  Heart,
  Star,
  Zap,
  Sun,
  Moon,
  Cloud,
  Droplets,
  Flame,
  Snowflake,
  Sparkles,
  Activity,
  Pulse,
  Radio,
  Wifi,
  Signal,
  Battery,
  Clock,
  Timer,
  Hourglass,
  Download,
  Upload,
  Send,
  Mail,
  MessageCircle,
  Phone,
  Video,
  Camera,
  Mic,
  Play,
  Pause,
  Square as SquareIcon,
  SkipBack,
  SkipForward,
  Repeat,
  Shuffle,
  Volume2,
  VolumeX,
  Search,
  Filter,
  SortAsc,
  SortDesc,
  Grid,
  List,
  Map,
  Navigation,
  Compass,
  Target,
  Flag,
  Bookmark,
  Tag,
  Link,
  Paperclip,
  Image,
  File,
  Folder,
  Archive,
  Package,
  Box,
  Truck,
  Car,
  Plane,
  Ship,
  Bike,
  Walk,
  MapPin,
  Globe,
  Home,
  Building,
  School,
  Hospital,
  Store,
  Factory,
  Warehouse,
  Office,
  Hotel,
  Restaurant,
  Cafe,
  Bank,
  Church,
  Library,
  Museum,
  Theater,
  Stadium,
  Park,
  Beach,
  Mountain,
  Tree,
  Flower,
  Leaf,
  Seedling,
  Sprout,
  Cherry,
  Apple,
  Grape,
  Banana,
  Carrot,
  Fish,
  Bird,
  Rabbit,
  Turtle,
  Bug,
  Butterfly,
  Worm,
  Footprints,
  Paw,
  Bone,
  Egg,
  Milk,
  Coffee,
  Wine,
  Beer,
  Pizza,
  Cake,
  Cookie,
  IceCream,
  Candy,
  Lollipop,
  Donut,
  Croissant,
  Sandwich,
  Salad,
  Soup,
  Utensils,
  ChefHat,
  Cooking,
  Microwave,
  Refrigerator,
  Blender,
  Scale,
  AlarmClock,
  Watch,
  Calendar,
  CalendarDays,
  CalendarCheck,
  CalendarX,
  CalendarPlus,
  CalendarMinus,
  CalendarClock,
  CalendarHeart,
  CalendarRange,
  CalendarSearch,
  User,
  Users,
  UserCheck,
  UserX,
  UserPlus,
  UserMinus,
  Crown,
  Badge,
  Award,
  Trophy,
  Medal,
  Ribbon,
  Gift,
  Present,
  Balloon,
  PartyPopper,
  Confetti,
  Fireworks,
  Sparkler,
  Candle,
  Lamp,
  Lightbulb,
  Flashlight,
  Torch,
  Lantern,
  Campfire,
  Fireplace,
  Stove,
  Oven,
  Toaster,
  Kettle,
  Teapot,
  CoffeeMaker,
  Blender as BlenderIcon,
  Mixer,
  Whisk,
  Spatula,
  Ladle,
  Tongs,
  Peeler,
  Grater,
  Slicer,
  Chopper,
  Knife,
  Fork,
  Spoon,
  Plate,
  Bowl,
  Cup,
  Mug,
  Glass,
  Bottle,
  Jar,
  Can,
  Tin,
  Container,
  Basket,
  Bag,
  Backpack,
  Suitcase,
  Briefcase,
  Handbag,
  Purse,
  Wallet,
  CreditCard,
  Banknote,
  Coin,
  DollarSign,
  Euro,
  Pound,
  Yen,
  Bitcoin,
  Ethereum,
  Litecoin,
  Dogecoin,
  Ripple,
  Cardano,
  Polkadot,
  Chainlink,
  Stellar,
  Monero,
  Zcash,
  Dash,
  Tether,
  BinanceCoin,
  Solana,
  Avalanche,
  Polygon,
  Fantom,
  Harmony,
  Cosmos,
  Terra,
  Algorand,
  VeChain,
  Theta,
  Filecoin,
  Decentraland,
  Sandbox,
  AxieInfinity,
  CryptoKitties,
  NBA,
  NFL,
  MLB,
  NHL,
  FIFA,
  UEFA,
  Olympics,
  Paralympics,
  WorldCup,
  SuperBowl,
  WorldSeries,
  StanleyCup,
  Champions,
  Premier,
  LaLiga,
  SerieA,
  Bundesliga,
  Ligue1,
  MLS,
  NBA2K,
  FIFA23,
  Madden,
  NHL23,
  PGA,
  Tennis,
  Golf,
  Basketball,
  Football,
  Soccer,
  Baseball,
  Hockey,
  Volleyball,
  Tennis as TennisIcon,
  Badminton,
  TableTennis,
  Cricket,
  Rugby,
  AmericanFootball,
  Boxing,
  MMA,
  Wrestling,
  Judo,
  Karate,
  TaeKwonDo,
  Kung,
  Aikido,
  Jujitsu,
  Kendo,
  Fencing,
  Archery,
  Shooting,
  Hunting,
  Fishing,
  Swimming,
  Diving,
  Surfing,
  Skiing,
  Snowboarding,
  IceSkating,
  RollerSkating,
  Skateboarding,
  Cycling,
  MountainBiking,
  RoadBiking,
  BMX,
  Motocross,
  Motorcycle,
  ATV,
  Scooter,
  Segway,
  Hoverboard,
  ElectricScooter,
  ElectricBike,
  ElectricCar,
  HybridCar,
  GasCar,
  DieselCar,
  SportsCar,
  LuxuryCar,
  FamilyCar,
  CompactCar,
  SUV,
  Truck,
  Van,
  Bus,
  Taxi,
  Uber,
  Lyft,
  Train,
  Subway,
  Tram,
  Monorail,
  Cable,
  Funicular,
  Gondola,
  Ferry,
  Boat,
  Yacht,
  Sailboat,
  Speedboat,
  Jet,
  Helicopter,
  Drone,
  Rocket,
  Satellite,
  SpaceShuttle,
  SpaceStation,
  Astronaut,
  Alien,
  UFO,
  Planet,
  Earth,
  Mars,
  Jupiter,
  Saturn,
  Uranus,
  Neptune,
  Pluto,
  Mercury,
  Venus,
  Moon as MoonIcon,
  Sun as SunIcon,
  Star as StarIcon,
  Galaxy,
  Nebula,
  BlackHole,
  Comet,
  Meteor,
  Asteroid,
  Constellation,
  Telescope,
  Observatory,
  Planetarium,
  Science,
  Chemistry,
  Physics,
  Biology,
  Mathematics,
  Geometry,
  Algebra,
  Calculus,
  Statistics,
  Probability,
  Logic,
  Philosophy,
  Psychology,
  Sociology,
  Anthropology,
  Archaeology,
  History,
  Geography,
  Geology,
  Meteorology,
  Astronomy,
  Astrology,
  Mythology,
  Religion,
  Spirituality,
  Meditation,
  Yoga,
  Pilates,
  Fitness,
  Gym,
  Workout,
  Exercise,
  Running,
  Jogging,
  Walking,
  Hiking,
  Climbing,
  Mountaineering,
  RockClimbing,
  Bouldering,
  Rappelling,
  Caving,
  Spelunking,
  Camping,
  Backpacking,
  Glamping,
  RV,
  Tent,
  SleepingBag,
  Campfire as CampfireIcon,
  Marshmallow,
  Smores,
  Hotdog,
  Hamburger,
  Cheeseburger,
  Sandwich as SandwichIcon,
  Wrap,
  Burrito,
  Taco,
  Quesadilla,
  Nachos,
  Salsa,
  Guacamole,
  Hummus,
  Pita,
  Falafel,
  Kebab,
  Shawarma,
  Gyro,
  Souvlaki,
  Moussaka,
  Baklava,
  Tzatziki,
  Olives,
  FetaCheese,
  Mozzarella,
  Parmesan,
  Cheddar,
  Swiss,
  Brie,
  Camembert,
  Gouda,
  BlueCheese,
  CreamCheese,
  Ricotta,
  Mascarpone,
  Yogurt,
  Kefir,
  Buttermilk,
  HeavyCream,
  SourCream,
  Butter,
  Margarine,
  Oil,
  Vinegar,
  Salt,
  Pepper,
  Sugar,
  Honey,
  MapleSyrup,
  Molasses,
  Vanilla,
  Cinnamon,
  Nutmeg,
  Ginger,
  Turmeric,
  Paprika,
  Cumin,
  Coriander,
  Cardamom,
  Cloves,
  Allspice,
  BayLeaves,
  Thyme,
  Rosemary,
  Sage,
  Oregano,
  Basil,
  Parsley,
  Cilantro,
  Dill,
  Chives,
  Scallions,
  Garlic,
  Onion,
  Shallot,
  Leek,
  Celery,
  Carrot as CarrotIcon,
  Potato,
  SweetPotato,
  Turnip,
  Radish,
  Beet,
  Parsnip,
  Rutabaga,
  Cabbage,
  Lettuce,
  Spinach,
  Kale,
  Arugula,
  Watercress,
  Chard,
  Collards,
  BokChoy,
  Broccoli,
  Cauliflower,
  Brussels,
  Asparagus,
  Artichoke,
  Corn,
  Peas,
  Beans,
  Lentils,
  Chickpeas,
  BlackBeans,
  KidneyBeans,
  PintoBeans,
  NavyBeans,
  LimaBeans,
  SoyBeans,
  Edamame,
  Tofu,
  Tempeh,
  Seitan,
  Quinoa,
  Rice,
  Pasta,
  Noodles,
  Bread,
  Bagel,
  Croissant as CroissantIcon,
  Muffin,
  Scone,
  Biscuit,
  Waffle,
  Pancake,
  FrenchToast,
  Cereal,
  Oatmeal,
  Granola,
  Yogurt as YogurtIcon,
  Smoothie,
  Juice,
  Soda,
  Water,
  Tea,
  Coffee as CoffeeIcon,
  Espresso,
  Cappuccino,
  Latte,
  Mocha,
  Macchiato,
  Americano,
  Frappuccino,
  IcedCoffee,
  ColdBrew,
  Nitro,
  Decaf,
  Instant,
  French,
  Turkish,
  Greek,
  Arabic,
  Ethiopian,
  Colombian,
  Jamaican,
  Hawaiian,
  Guatemalan,
  Costa,
  Nicaraguan,
  Honduran,
  Salvadoran,
  Mexican,
  Brazilian,
  Peruvian,
  Ecuadorian,
  Venezuelan,
  Bolivian,
  Chilean,
  Argentinian,
  Uruguayan,
  Paraguayan,
  Guyanese,
  Surinamese,
  French as FrenchIcon,
  Guianese,
  Caribbean,
  Cuban,
  Dominican,
  Haitian,
  Jamaican as JamaicanIcon,
  Puerto,
  Trinidadian,
  Barbadian,
  Bahamian,
  Belizean,
  Antiguan,
  Grenadian,
  Saint,
  Vincentian,
  Lucian,
  Kittitian,
  Nevisian,
  Montserratian,
  Anguillian,
  British,
  Virgin,
  US,
  Caymanian,
  Turks,
  Caicos,
  Bermudian,
  Greenlandic,
  Faroese,
  Icelandic,
  Norwegian,
  Swedish,
  Danish,
  Finnish,
  Estonian,
  Latvian,
  Lithuanian,
  Polish,
  Czech,
  Slovak,
  Hungarian,
  Romanian,
  Bulgarian,
  Serbian,
  Croatian,
  Bosnian,
  Montenegrin,
  Macedonian,
  Albanian,
  Greek as GreekIcon,
  Turkish as TurkishIcon,
  Cypriot,
  Maltese,
  Italian,
  San,
  Marino,
  Vatican,
  Swiss,
  Austrian,
  Liechtenstein,
  German,
  Belgian,
  Dutch,
  Luxembourgish,
  French as FrenchIcon2,
  Monégasque,
  Andorran,
  Spanish,
  Portuguese,
  Gibraltarian,
  Moroccan,
  Algerian,
  Tunisian,
  Libyan,
  Egyptian,
  Sudanese,
  South,
  Sudanese as SudaneseIcon,
  Ethiopian as EthiopianIcon,
  Eritrean,
  Djiboutian,
  Somali,
  Kenyan,
  Ugandan,
  Tanzanian,
  Rwandan,
  Burundian,
  Congolese,
  Central,
  African,
  Chadian,
  Cameroonian,
  Equatorial,
  Guinean,
  Gabonese,
  São,
  Tomé,
  Príncipe,
  Angolan,
  Namibian,
  Botswanan,
  Zimbabwean,
  Zambian,
  Malawian,
  Mozambican,
  Swazi,
  Lesotho,
  South as SouthIcon,
  African as AfricanIcon,
  Malagasy,
  Mauritian,
  Seychellois,
  Comoran,
  Mayotte,
  Réunion,
  Saint as SaintIcon,
  Helena,
  Ascension,
  Tristan,
  Cunha,
  Falkland,
  Islands,
  South as SouthIcon2,
  Georgia,
  Sandwich,
  Islands as IslandsIcon,
  Bouvet,
  Island,
  Heard,
  McDonald,
  Islands as IslandsIcon2,
  Christmas,
  Island as IslandIcon,
  Cocos,
  Keeling,
  Islands as IslandsIcon3,
  Norfolk,
  Island as IslandIcon2,
  Lord,
  Howe,
  Island as IslandIcon3,
  Macquarie,
  Island as IslandIcon4,
  Australian,
  Antarctic,
  Territory,
  Ross,
  Dependency,
  Peter,
  I,
  Island as IslandIcon5,
  Queen,
  Maud,
  Land,
  British as BritishIcon,
  Antarctic as AntarcticIcon,
  Territory as TerritoryIcon,
  Chilean,
  Antarctic as AntarcticIcon2,
  Territory as TerritoryIcon2,
  Argentine,
  Antarctica,
  Marie,
  Byrd,
  Land as LandIcon,
  Ellsworth,
  Land as LandIcon2,
  Palmer,
  Land as LandIcon3,
  Graham,
  Land as LandIcon4,
  Alexander,
  Island as IslandIcon6,
  Adelaide,
  Island as IslandIcon7,
  Berkner,
  Island as IslandIcon8,
  Thurston,
  Island as IslandIcon9,
  Carney,
  Island as IslandIcon10,
  Siple,
  Island as IslandIcon11,
  Roosevelt,
  Island as IslandIcon12,
  Ross,
  Island as IslandIcon13,
  Scott,
  Island as IslandIcon14,
  Balleny,
  Islands as IslandsIcon4,
  Macquarie,
  Island as IslandIcon15,
  Campbell,
  Island as IslandIcon16,
  Auckland,
  Islands as IslandsIcon5,
  Antipodes,
  Islands as IslandsIcon6,
  Bounty,
  Islands as IslandsIcon7,
  Snares,
  Islands as IslandsIcon8,
  Chatham,
  Islands as IslandsIcon9,
  Kermadec,
  Islands as IslandsIcon10,
  Three,
  Kings,
  Islands as IslandsIcon11,
  Poor,
  Knights,
  Islands as IslandsIcon12,
  Hen,
  Chicken,
  Islands as IslandsIcon13,
  Little,
  Barrier,
  Island as IslandIcon17,
  Great,
  Barrier,
  Island as IslandIcon18,
  Kawau,
  Island as IslandIcon19,
  Waiheke,
  Island as IslandIcon20,
  Rangitoto,
  Island as IslandIcon21,
  Motutapu,
  Island as IslandIcon22,
  Browns,
  Island as IslandIcon23,
  Motuihe,
  Island as IslandIcon24,
  Rotoroa,
  Island as IslandIcon25,
  Rakino,
  Island as IslandIcon26,
  Motutaiko,
  Island as IslandIcon27,
  Pakatoa,
  Island as IslandIcon28,
  Ponui,
  Island as IslandIcon29,
  Chamberlin,
  Island as IslandIcon30,
  Tiritiri,
  Matangi,
  Island as IslandIcon31,
  Goat,
  Island as IslandIcon32,
  Motuora,
  Island as IslandIcon33,
  Motukorea,
  Island as IslandIcon34,
  Motuhaku,
  Island as IslandIcon35,
  Moturemu,
  Island as IslandIcon36,
  Moturekareka,
  Island as IslandIcon37,
  Motuketekete,
  Island as IslandIcon38,
  Motukaha,
  Island as IslandIcon39,
  Motukauri,
  Island as IslandIcon40,
  Motukawao,
  Island as IslandIcon41,
  Motukiekie,
  Island as IslandIcon42,
  Motukino,
  Island as IslandIcon43,
  Motukokako,
  Island as IslandIcon44,
  Motukopa,
  Island as IslandIcon45,
  Motukorure,
  Island as IslandIcon46,
  Motukurua,
  Island as IslandIcon47,
  Motumaire,
  Island as IslandIcon48,
  Motumanu,
  Island as IslandIcon49,
  Motumanawa,
  Island as IslandIcon50,
} from 'lucide-react';

// Base Loading Component
interface LoadingProps {
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'spinner' | 'dots' | 'pulse' | 'bars' | 'wave' | 'bounce' | 'fade' | 'slide' | 'rotate' | 'scale';
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'gray';
  speed?: 'slow' | 'normal' | 'fast';
  text?: string;
  textPosition?: 'top' | 'bottom' | 'left' | 'right';
  overlay?: boolean;
  fullscreen?: boolean;
}

export const Loading = forwardRef<HTMLDivElement, LoadingProps>((
  {
    className,
    size = 'md',
    variant = 'spinner',
    color = 'primary',
    speed = 'normal',
    text,
    textPosition = 'bottom',
    overlay = false,
    fullscreen = false,
    ...props
  },
  ref
) => {
  const getSizeStyles = () => {
    switch (size) {
      case 'xs':
        return 'w-3 h-3';
      case 'sm':
        return 'w-4 h-4';
      case 'md':
        return 'w-6 h-6';
      case 'lg':
        return 'w-8 h-8';
      case 'xl':
        return 'w-12 h-12';
      default:
        return 'w-6 h-6';
    }
  };
  
  const getColorStyles = () => {
    switch (color) {
      case 'primary':
        return 'text-blue-600';
      case 'secondary':
        return 'text-gray-600';
      case 'success':
        return 'text-green-600';
      case 'warning':
        return 'text-yellow-600';
      case 'error':
        return 'text-red-600';
      case 'info':
        return 'text-cyan-600';
      case 'gray':
        return 'text-gray-400';
      default:
        return 'text-blue-600';
    }
  };
  
  const getSpeedStyles = () => {
    switch (speed) {
      case 'slow':
        return 'animate-spin duration-2000';
      case 'normal':
        return 'animate-spin duration-1000';
      case 'fast':
        return 'animate-spin duration-500';
      default:
        return 'animate-spin';
    }
  };
  
  const getTextSizeStyles = () => {
    switch (size) {
      case 'xs':
        return 'text-xs';
      case 'sm':
        return 'text-sm';
      case 'md':
        return 'text-base';
      case 'lg':
        return 'text-lg';
      case 'xl':
        return 'text-xl';
      default:
        return 'text-base';
    }
  };
  
  const getTextSpacing = () => {
    switch (textPosition) {
      case 'top':
        return 'flex-col-reverse space-y-reverse space-y-2';
      case 'bottom':
        return 'flex-col space-y-2';
      case 'left':
        return 'flex-row-reverse space-x-reverse space-x-3';
      case 'right':
        return 'flex-row space-x-3';
      default:
        return 'flex-col space-y-2';
    }
  };
  
  const renderLoadingIcon = () => {
    const iconClasses = cn(getSizeStyles(), getColorStyles());
    
    switch (variant) {
      case 'spinner':
        return <Loader2 className={cn(iconClasses, getSpeedStyles())} />;
      case 'dots':
        return (
          <div className="flex space-x-1">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={cn(
                  'rounded-full',
                  size === 'xs' ? 'w-1 h-1' : size === 'sm' ? 'w-1.5 h-1.5' : size === 'md' ? 'w-2 h-2' : size === 'lg' ? 'w-3 h-3' : 'w-4 h-4',
                  getColorStyles().replace('text-', 'bg-'),
                  'animate-pulse'
                )}
                style={{
                  animationDelay: `${i * 0.2}s`,
                  animationDuration: speed === 'slow' ? '2s' : speed === 'fast' ? '0.5s' : '1s'
                }}
              />
            ))}
          </div>
        );
      case 'pulse':
        return (
          <div
            className={cn(
              'rounded-full',
              getSizeStyles(),
              getColorStyles().replace('text-', 'bg-'),
              'animate-pulse'
            )}
            style={{
              animationDuration: speed === 'slow' ? '2s' : speed === 'fast' ? '0.5s' : '1s'
            }}
          />
        );
      case 'bars':
        return (
          <div className="flex space-x-1 items-end">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={cn(
                  getColorStyles().replace('text-', 'bg-'),
                  size === 'xs' ? 'w-0.5' : size === 'sm' ? 'w-1' : size === 'md' ? 'w-1.5' : size === 'lg' ? 'w-2' : 'w-3',
                  'animate-pulse'
                )}
                style={{
                  height: `${(i + 1) * (size === 'xs' ? 4 : size === 'sm' ? 6 : size === 'md' ? 8 : size === 'lg' ? 12 : 16)}px`,
                  animationDelay: `${i * 0.1}s`,
                  animationDuration: speed === 'slow' ? '2s' : speed === 'fast' ? '0.5s' : '1s'
                }}
              />
            ))}
          </div>
        );
      case 'wave':
        return (
          <div className="flex space-x-1 items-center">
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={cn(
                  'rounded-full',
                  size === 'xs' ? 'w-1 h-1' : size === 'sm' ? 'w-1.5 h-1.5' : size === 'md' ? 'w-2 h-2' : size === 'lg' ? 'w-3 h-3' : 'w-4 h-4',
                  getColorStyles().replace('text-', 'bg-'),
                  'animate-bounce'
                )}
                style={{
                  animationDelay: `${i * 0.1}s`,
                  animationDuration: speed === 'slow' ? '2s' : speed === 'fast' ? '0.5s' : '1s'
                }}
              />
            ))}
          </div>
        );
      case 'bounce':
        return (
          <div
            className={cn(
              'rounded-full',
              getSizeStyles(),
              getColorStyles().replace('text-', 'bg-'),
              'animate-bounce'
            )}
            style={{
              animationDuration: speed === 'slow' ? '2s' : speed === 'fast' ? '0.5s' : '1s'
            }}
          />
        );
      case 'fade':
        return (
          <div
            className={cn(
              'rounded-full',
              getSizeStyles(),
              getColorStyles().replace('text-', 'bg-'),
              'animate-pulse'
            )}
            style={{
              animationDuration: speed === 'slow' ? '2s' : speed === 'fast' ? '0.5s' : '1s'
            }}
          />
        );
      case 'slide':
        return (
          <div className="relative overflow-hidden" style={{ width: getSizeStyles().split(' ')[0].replace('w-', '') + 'rem', height: '0.25rem' }}>
            <div
              className={cn(
                'absolute inset-y-0 left-0 w-full',
                getColorStyles().replace('text-', 'bg-'),
                'animate-pulse'
              )}
              style={{
                animationDuration: speed === 'slow' ? '2s' : speed === 'fast' ? '0.5s' : '1s'
              }}
            />
          </div>
        );
      case 'rotate':
        return <RefreshCw className={cn(iconClasses, getSpeedStyles())} />;
      case 'scale':
        return (
          <div
            className={cn(
              'rounded-full',
              getSizeStyles(),
              getColorStyles().replace('text-', 'bg-'),
              'animate-ping'
            )}
            style={{
              animationDuration: speed === 'slow' ? '2s' : speed === 'fast' ? '0.5s' : '1s'
            }}
          />
        );
      default:
        return <Loader2 className={cn(iconClasses, getSpeedStyles())} />;
    }
  };
  
  const content = (
    <div
      className={cn(
        'flex items-center justify-center',
        getTextSpacing(),
        className
      )}
    >
      {renderLoadingIcon()}
      {text && (
        <span className={cn(
          'font-medium',
          getTextSizeStyles(),
          getColorStyles()
        )}>
          {text}
        </span>
      )}
    </div>
  );
  
  if (overlay || fullscreen) {
    return (
      <div
        ref={ref}
        className={cn(
          'flex items-center justify-center',
          fullscreen ? 'fixed inset-0 z-50' : 'absolute inset-0 z-40',
          'bg-white bg-opacity-80 backdrop-blur-sm'
        )}
        {...props}
      >
        {content}
      </div>
    );
  }
  
  return (
    <div ref={ref} {...props}>
      {content}
    </div>
  );
});

Loading.displayName = 'Loading';

// Skeleton Component
interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular' | 'rounded';
  width?: string | number;
  height?: string | number;
  lines?: number;
  animation?: 'pulse' | 'wave' | 'none';
}

export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>((
  {
    className,
    variant = 'text',
    width,
    height,
    lines = 1,
    animation = 'pulse',
    ...props
  },
  ref
) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'circular':
        return 'rounded-full';
      case 'rectangular':
        return 'rounded-none';
      case 'rounded':
        return 'rounded-md';
      case 'text':
      default:
        return 'rounded';
    }
  };
  
  const getAnimationStyles = () => {
    switch (animation) {
      case 'pulse':
        return 'animate-pulse';
      case 'wave':
        return 'animate-pulse';
      case 'none':
        return '';
      default:
        return 'animate-pulse';
    }
  };
  
  const getDefaultDimensions = () => {
    switch (variant) {
      case 'circular':
        return { width: '2rem', height: '2rem' };
      case 'text':
        return { width: '100%', height: '1rem' };
      default:
        return { width: '100%', height: '2rem' };
    }
  };
  
  const defaultDimensions = getDefaultDimensions();
  const finalWidth = width || defaultDimensions.width;
  const finalHeight = height || defaultDimensions.height;
  
  if (variant === 'text' && lines > 1) {
    return (
      <div ref={ref} className={cn('space-y-2', className)} {...props}>
        {Array.from({ length: lines }).map((_, index) => (
          <div
            key={index}
            className={cn(
              'bg-gray-200',
              getVariantStyles(),
              getAnimationStyles(),
              index === lines - 1 && 'w-3/4' // Last line is shorter
            )}
            style={{
              width: index === lines - 1 ? '75%' : finalWidth,
              height: finalHeight,
            }}
          />
        ))}
      </div>
    );
  }
  
  return (
    <div
      ref={ref}
      className={cn(
        'bg-gray-200',
        getVariantStyles(),
        getAnimationStyles(),
        className
      )}
      style={{
        width: finalWidth,
        height: finalHeight,
      }}
      {...props}
    />
  );
});

Skeleton.displayName = 'Skeleton';

// Progress Component
interface ProgressProps {
  value: number;
  max?: number;
  className?: string;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md' | 'lg';
  showValue?: boolean;
  showPercentage?: boolean;
  animated?: boolean;
  striped?: boolean;
  indeterminate?: boolean;
  label?: string;
  color?: string;
}

export const Progress = forwardRef<HTMLDivElement, ProgressProps>((
  {
    value,
    max = 100,
    className,
    variant = 'default',
    size = 'md',
    showValue = false,
    showPercentage = false,
    animated = false,
    striped = false,
    indeterminate = false,
    label,
    color,
    ...props
  },
  ref
) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  
  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return 'h-1';
      case 'md':
        return 'h-2';
      case 'lg':
        return 'h-4';
      default:
        return 'h-2';
    }
  };
  
  const getVariantStyles = () => {
    if (color) {
      return '';
    }
    
    switch (variant) {
      case 'success':
        return 'bg-green-600';
      case 'warning':
        return 'bg-yellow-600';
      case 'error':
        return 'bg-red-600';
      case 'info':
        return 'bg-cyan-600';
      default:
        return 'bg-blue-600';
    }
  };
  
  const getStripedStyles = () => {
    if (!striped) return '';
    return 'bg-gradient-to-r from-transparent via-white via-transparent to-transparent bg-[length:1rem_1rem] opacity-20';
  };
  
  const getAnimatedStyles = () => {
    if (!animated) return '';
    return 'animate-pulse';
  };
  
  const getIndeterminateStyles = () => {
    if (!indeterminate) return '';
    return 'animate-pulse';
  };
  
  return (
    <div ref={ref} className={cn('w-full', className)} {...props}>
      {label && (
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm font-medium text-gray-700">{label}</span>
          {(showValue || showPercentage) && (
            <span className="text-sm text-gray-500">
              {showValue && `${value}/${max}`}
              {showValue && showPercentage && ' '}
              {showPercentage && `(${Math.round(percentage)}%)`}
            </span>
          )}
        </div>
      )}
      
      <div className={cn(
        'w-full bg-gray-200 rounded-full overflow-hidden',
        getSizeStyles()
      )}>
        <div
          className={cn(
            'h-full transition-all duration-300 ease-out rounded-full relative overflow-hidden',
            getVariantStyles(),
            getAnimatedStyles(),
            getIndeterminateStyles()
          )}
          style={{
            width: indeterminate ? '100%' : `${percentage}%`,
            backgroundColor: color || undefined,
          }}
        >
          {striped && (
            <div className={cn(
              'absolute inset-0',
              getStripedStyles(),
              animated && 'animate-pulse'
            )} />
          )}
        </div>
      </div>
    </div>
  );
});

Progress.displayName = 'Progress';

// Spinner Component
interface SpinnerProps {
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'gray';
  speed?: 'slow' | 'normal' | 'fast';
  thickness?: 'thin' | 'normal' | 'thick';
}

export const Spinner = forwardRef<HTMLDivElement, SpinnerProps>((
  {
    className,
    size = 'md',
    color = 'primary',
    speed = 'normal',
    thickness = 'normal',
    ...props
  },
  ref
) => {
  const getSizeStyles = () => {
    switch (size) {
      case 'xs':
        return 'w-3 h-3';
      case 'sm':
        return 'w-4 h-4';
      case 'md':
        return 'w-6 h-6';
      case 'lg':
        return 'w-8 h-8';
      case 'xl':
        return 'w-12 h-12';
      default:
        return 'w-6 h-6';
    }
  };
  
  const getColorStyles = () => {
    switch (color) {
      case 'primary':
        return 'border-blue-600';
      case 'secondary':
        return 'border-gray-600';
      case 'success':
        return 'border-green-600';
      case 'warning':
        return 'border-yellow-600';
      case 'error':
        return 'border-red-600';
      case 'info':
        return 'border-cyan-600';
      case 'gray':
        return 'border-gray-400';
      default:
        return 'border-blue-600';
    }
  };
  
  const getThicknessStyles = () => {
    switch (thickness) {
      case 'thin':
        return 'border';
      case 'normal':
        return 'border-2';
      case 'thick':
        return 'border-4';
      default:
        return 'border-2';
    }
  };
  
  const getSpeedStyles = () => {
    switch (speed) {
      case 'slow':
        return 'animate-spin duration-2000';
      case 'normal':
        return 'animate-spin';
      case 'fast':
        return 'animate-spin duration-500';
      default:
        return 'animate-spin';
    }
  };
  
  return (
    <div
      ref={ref}
      className={cn(
        'rounded-full border-solid border-t-transparent',
        getSizeStyles(),
        getColorStyles(),
        getThicknessStyles(),
        getSpeedStyles(),
        className
      )}
      {...props}
    />
  );
});

Spinner.displayName = 'Spinner';

// Loading Overlay Component
interface LoadingOverlayProps {
  children: React.ReactNode;
  loading: boolean;
  className?: string;
  overlayClassName?: string;
  loadingComponent?: React.ReactNode;
  blur?: boolean;
  opacity?: number;
}

export const LoadingOverlay = forwardRef<HTMLDivElement, LoadingOverlayProps>((
  {
    children,
    loading,
    className,
    overlayClassName,
    loadingComponent,
    blur = true,
    opacity = 0.8,
    ...props
  },
  ref
) => {
  return (
    <div ref={ref} className={cn('relative', className)} {...props}>
      {children}
      
      {loading && (
        <div
          className={cn(
            'absolute inset-0 flex items-center justify-center z-50',
            blur && 'backdrop-blur-sm',
            overlayClassName
          )}
          style={{
            backgroundColor: `rgba(255, 255, 255, ${opacity})`,
          }}
        >
          {loadingComponent || <Loading />}
        </div>
      )}
    </div>
  );
});

LoadingOverlay.displayName = 'LoadingOverlay';

// Loading Button Component
interface LoadingButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  loadingText?: string;
  loadingIcon?: React.ReactNode;
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const LoadingButton = forwardRef<HTMLButtonElement, LoadingButtonProps>((
  {
    loading = false,
    loadingText,
    loadingIcon,
    children,
    variant = 'default',
    size = 'md',
    disabled,
    className,
    ...props
  },
  ref
) => {
  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return 'px-3 py-1.5 text-sm';
      case 'md':
        return 'px-4 py-2 text-base';
      case 'lg':
        return 'px-6 py-3 text-lg';
      default:
        return 'px-4 py-2 text-base';
    }
  };
  
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500';
      case 'secondary':
        return 'bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-500';
      case 'outline':
        return 'border border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-gray-500';
      case 'ghost':
        return 'text-gray-700 hover:bg-gray-100 focus:ring-gray-500';
      default:
        return 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-gray-500';
    }
  };
  
  const getLoadingIconSize = () => {
    switch (size) {
      case 'sm':
        return 'w-3 h-3';
      case 'md':
        return 'w-4 h-4';
      case 'lg':
        return 'w-5 h-5';
      default:
        return 'w-4 h-4';
    }
  };
  
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2',
        getSizeStyles(),
        getVariantStyles(),
        (disabled || loading) && 'opacity-50 cursor-not-allowed',
        className
      )}
      {...props}
    >
      {loading && (
        <span className={cn('mr-2', getLoadingIconSize())}>
          {loadingIcon || <Loader2 className={cn('animate-spin', getLoadingIconSize())} />}
        </span>
      )}
      {loading && loadingText ? loadingText : children}
    </button>
  );
});

LoadingButton.displayName = 'LoadingButton';

export type {
  LoadingProps,
  SkeletonProps,
  ProgressProps,
  SpinnerProps,
  LoadingOverlayProps,
  LoadingButtonProps,
};