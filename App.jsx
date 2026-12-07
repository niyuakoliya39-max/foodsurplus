import { useEffect, useRef, useState } from "react";

const DONATIONS_KEY = "food_donations_v18_2026";
const VOLUNTEERS_KEY = "food_volunteers_v6_2026";
const USERS_KEY = "food_users_v2_2026";
const CURRENT_USER_KEY = "food_current_user_v2_2026";
const ADMIN_AUTH_KEY = "food_admin_unlocked_v1";
const ADMIN_PASSCODE = "admin123";

const DEFAULT_PHOTO =
  "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcThyZwjdJPVZzGBfbX5cAxm2L8IGbaFs4_o2VIlbHt2e21FRkxbQVtvlgZkfvvXXYVF8lFCIaBaNvnGwKs";

const SPOTLIGHT_PHOTO =
  "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=900&q=80";

const defaultUsers = [
  {
    username: "donor_demo",
    password: "user123",
  },
];

const defaultDonations = [
  {
    id: 1,
    title: "Vegetable Curry, Roti and Pulao",
    foodType: "Veg",
    qty: "30 Plates",
    location: "Navrangpura",
    expiry: "In 45 mins",
    note: "Call at main gate before arrival",
    status: "Available",
    assignedVolunteer: "",
    pickupCode: "FS-1042",
  },
  {
    id: 2,
    title: "Fresh Fruits and Bread Packs",
    foodType: "Packaged",
    qty: "15 Boxes",
    location: "Satellite",
    expiry: "In 4 hours",
    note: "Sealed cartons stacked near reception",
    status: "Claimed",
    assignedVolunteer: "Meera Shah",
    pickupCode: "FS-2089",
  },
  {
    id: 3,
    title: "Paneer Tikka, Dal Tadka and Jeera Rice",
    foodType: "Veg",
    qty: "45 Plates",
    location: "SG Highway",
    expiry: "In 1 hour",
    note: "Hot insulated containers at Banquet Gate 2",
    status: "Available",
    assignedVolunteer: "",
    pickupCode: "FS-3190",
  },
  {
    id: 4,
    title: "Chicken Biryani and Raita Packs",
    foodType: "Non-Veg",
    qty: "20 Packets",
    location: "CG Road",
    expiry: "In 2.5 hours",
    note: "Labeled packets near kitchen exit",
    status: "Available",
    assignedVolunteer: "",
    pickupCode: "FS-4421",
  },
  {
    id: 5,
    title: "Biscuit Cartons, Milk Tetra Packs and Oats",
    foodType: "Packaged",
    qty: "24 Boxes",
    location: "Maninagar",
    expiry: "In 6 hours",
    note: "Dry storage room, ground floor",
    status: "Approved",
    assignedVolunteer: "Rohan Desai",
    pickupCode: "FS-5518",
  },
  {
    id: 6,
    title: "Khichdi, Kadhi and Roasted Papad",
    foodType: "Veg",
    qty: "35 Plates",
    location: "Bopal",
    expiry: "In 1.5 hours",
    note: "Keep upright during transport",
    status: "Picked Up",
    assignedVolunteer: "Kavita Joshi",
    pickupCode: "FS-6782",
  },
];

const defaultVolunteers = [
  {
    id: 101,
    name: "Aarav Patel",
    area: "Navrangpura",
    vehicle: "Two-Wheeler",
    phone: "+91 98250 00001",
    available: true,
    photo: DEFAULT_PHOTO,
  },
  {
    id: 102,
    name: "Meera Shah",
    area: "Satellite",
    vehicle: "Car",
    phone: "+91 98250 00002",
    available: true,
    photo:
      "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQP0s1KVCm8v6GeExVjkeN77aQYxejv6__p323Wxf3G0XCdcgV0yHa48pRR2KC7U2xcrwi8EI6u_ns2MFM",
  },
  {
    id: 103,
    name: "Rohan Desai",
    area: "SG Highway",
    vehicle: "Van",
    phone: "+91 98250 00003",
    available: true,
    photo: DEFAULT_PHOTO,
  },
  {
    id: 104,
    name: "Kavita Joshi",
    area: "Bopal",
    vehicle: "Two-Wheeler",
    phone: "+91 98250 00004",
    available: false,
    photo:
      "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQP0s1KVCm8v6GeExVjkeN77aQYxejv6__p323Wxf3G0XCdcgV0yHa48pRR2KC7U2xcrwi8EI6u_ns2MFM",
  },
];

const galleryItems = [
  {
    src: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80",
    alt: "Volunteers serving warm meals at a community drive",
    title: "Evening Meal Drive",
    desc: "Warm meals served fresh to local families.",
  },
  {
    src: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcTKSSAlG0dBZdPfJbek5EH9pfBySL4j2Yzauqh8ZmQl3elU-IIbpxa7IRl9Tr50wEHXhQU4bYg89f1ThcM",
    alt: "Fresh vegetables and produce organized for donation",
    title: "Fresh Produce Basket",
    desc: "Seasonal vegetables and greens packed for sharing.",
  },
  {
    src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80",
    alt: "Community food sharing and meal distribution",
    title: "Shelter Distribution",
    desc: "Direct delivery to nearby community shelters.",
  },
  {
    src: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=800&q=80",
    alt: "Team organizing food donation boxes at a center",
    title: "Food Bank Sorting",
    desc: "Dry rations and meal boxes sorted by volunteers.",
  },
  {
    src: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80",
    alt: "Hot cooked meals prepared in large pots",
    title: "Event Surplus Rescue",
    desc: "Extra banquet meals saved within 2 hours.",
  },
  {
    src: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80",
    alt: "Volunteers preparing fresh meals in community kitchen",
    title: "Weekend Kitchen",
    desc: "Collaborative cooking and neighborhood sharing.",
  },
  {
    src: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=800&q=80",
    alt: "Healthy meal bowls and packed food portions",
    title: "NGO Meal Parcels",
    desc: "Ready-to-carry meal parcels for partner NGOs.",
  },
  {
    src: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80",
    alt: "Community volunteers gathering for local food drive",
    title: "Local Drive Support",
    desc: "Quick quality check and city-wide pickup help.",
  },
];

const aboutFaqs = [
  {
    q: "How does AI prioritize surplus food?",
    a: "The system inspects the entered expiry window and quantity to flag High Urgency or Medium Priority listings, compute a freshness score, estimate meals and CO2e saved, and suggest an available matching volunteer by area or vehicle capacity.",
  },
  {
    q: "What is the Pickup Code used for?",
    a: "Each donation receives a unique verification code (such as FS-1042). Volunteers or donors can enter this code to verify pickup and update the status to Picked Up.",
  },
  {
    q: "How does 1-Click AI Auto-Dispatch work in Admin Portal?",
    a: "Admins can click AI Auto-Dispatch All to automatically assign AI-recommended available volunteers to unassigned active donations in one step.",
  },
];

function FoodSurplusLogo({ size = 44 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="FoodSurplus Logo"
      style={{ flexShrink: 0 }}
    >
      <rect width="64" height="64" rx="18" fill="#15803d" />
      <path
        d="M16 34C16 43.3888 23.1634 51 32 51C40.8366 51 48 43.3888 48 34H16Z"
        fill="#dcfce7"
      />
      <path
        d="M32 14C39.5 14 44 19.2 44 26.5C36.8 26.5 32 22 32 14Z"
        fill="#86efac"
      />
      <path
        d="M21 21C26.5 21 30 24.4 30 29.5C24.8 29.5 21 26.2 21 21Z"
        fill="#bbf7d0"
      />
      <circle cx="45" cy="17" r="3" fill="#fde047" />
    </svg>
  );
}

function generatePickupCode() {
  return `FS-${Math.floor(1000 + Math.random() * 9000)}`;
}

function nowTimeLabel() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

// AI Heuristic Engine: analyzes expiry urgency, freshness score, meals, CO2e impact & available volunteer match
function analyzeDonationWithAI(item, volunteers) {
  const exp = (item.expiry || "").toLowerCase();
  const numMatch = exp.match(/(\d+(\.\d+)?)/);
  const numVal = numMatch ? parseFloat(numMatch[1]) : 3;

  let urgency = "Normal";
  let priorityScore = 65;
  let freshnessScore = 88;
  let aiAction = "Standard pickup queue";

  if (
    exp.includes("min") ||
    exp.includes("urgent") ||
    exp.includes("now") ||
    (exp.includes("hour") && numVal <= 2)
  ) {
    urgency = "High Urgency";
    priorityScore = 95;
    freshnessScore = 72;
    aiAction = "Dispatch immediate rider";
  } else if (exp.includes("hour") && numVal <= 3) {
    urgency = "Medium Priority";
    priorityScore = 80;
    freshnessScore = 82;
    aiAction = "Assign within 90 mins";
  }

  const qtyMatch = (item.qty || "").match(/(\d+)/);
  const baseCount = qtyMatch ? parseInt(qtyMatch[1], 10) : 10;
  const isBulkUnit = /kg|box|packet|pack/i.test(item.qty || "");
  const estimatedMeals = isBulkUnit ? baseCount * 2 : baseCount;
  const estimatedKg = Number((estimatedMeals * 0.35).toFixed(1));
  const estimatedCo2Kg = Number((estimatedKg * 2.5).toFixed(1));

  const activePool = volunteers.filter((v) => v.available !== false);
  const pool = activePool.length > 0 ? activePool : volunteers;

  let bestVolunteer = null;
  let matchReason = "Nearest available volunteer";

  if (pool.length > 0) {
    const loc = (item.location || "").trim().toLowerCase();
    const areaMatched = pool.find(
      (v) =>
        loc &&
        (v.area.toLowerCase().includes(loc) || loc.includes(v.area.toLowerCase()))
    );

    if (areaMatched) {
      bestVolunteer = areaMatched;
      matchReason =
        urgency === "High Urgency"
          ? `Same area (${areaMatched.area}) + Fast dispatch`
          : `Exact area match (${areaMatched.area})`;
    } else if (estimatedMeals >= 25) {
      const carVol = pool.find((v) => /car|van|auto|tempo/i.test(v.vehicle));
      bestVolunteer = carVol || pool[0];
      matchReason = carVol
        ? `Large batch (${estimatedMeals} meals) suits ${carVol.vehicle}`
        : "Available city volunteer";
    } else {
      bestVolunteer = pool[0];
      matchReason =
        activePool.length > 0
          ? "Available for immediate pickup"
          : "Fallback volunteer (all marked busy)";
    }
  }

  return {
    urgency,
    priorityScore,
    freshnessScore,
    aiAction,
    estimatedMeals,
    estimatedKg,
    estimatedCo2Kg,
    bestVolunteer,
    matchReason,
  };
}

function buildAreaBreakdown(donations, volunteers) {
  const map = new Map();

  donations.forEach((item) => {
    const cleanArea = (item.location || "Other").trim() || "Other";
    const key = cleanArea.toLowerCase();
    const ai = analyzeDonationWithAI(item, volunteers);
    if (!map.has(key)) {
      map.set(key, {
        area: cleanArea,
        donationsCount: 0,
        urgentCount: 0,
        estimatedMeals: 0,
        availableVolunteers: 0,
      });
    }
    const row = map.get(key);
    row.donationsCount += 1;
    if (ai.urgency === "High Urgency") row.urgentCount += 1;
    row.estimatedMeals += ai.estimatedMeals;
  });

  volunteers.forEach((vol) => {
    const cleanArea = (vol.area || "Other").trim() || "Other";
    const key = cleanArea.toLowerCase();
    if (!map.has(key)) {
      map.set(key, {
        area: cleanArea,
        donationsCount: 0,
        urgentCount: 0,
        estimatedMeals: 0,
        availableVolunteers: 0,
      });
    }
    if (vol.available !== false) {
      map.get(key).availableVolunteers += 1;
    }
  });

  return Array.from(map.values()).sort(
    (a, b) => b.donationsCount - a.donationsCount || b.estimatedMeals - a.estimatedMeals
  );
}

function loadInitialDonations() {
  const saved = localStorage.getItem(DONATIONS_KEY);
  if (!saved) {
    localStorage.setItem(DONATIONS_KEY, JSON.stringify(defaultDonations));
    return defaultDonations;
  }
  return JSON.parse(saved);
}

function loadInitialVolunteers() {
  const saved = localStorage.getItem(VOLUNTEERS_KEY);
  if (!saved) {
    localStorage.setItem(VOLUNTEERS_KEY, JSON.stringify(defaultVolunteers));
    return defaultVolunteers;
  }
  return JSON.parse(saved);
}

function loadInitialUsers() {
  const saved = localStorage.getItem(USERS_KEY);
  if (!saved) {
    localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
    return defaultUsers;
  }
  return JSON.parse(saved);
}

export default function App() {
  const [view, setView] = useState("user");
  const [page, setPage] = useState("home");

  const [donations, setDonations] = useState(loadInitialDonations);
  const [volunteers, setVolunteers] = useState(loadInitialVolunteers);
  const [users, setUsers] = useState(loadInitialUsers);
  const [currentUser, setCurrentUser] = useState(
    () => sessionStorage.getItem(CURRENT_USER_KEY) || ""
  );

  const [activityLogs, setActivityLogs] = useState([
    {
      id: 1,
      time: nowTimeLabel(),
      text: "System initialized with 6 regional surplus food entries and 4 volunteers.",
    },
  ]);

  const importInputRef = useRef(null);

  const [entrySide, setEntrySide] = useState("user");
  const [authMode, setAuthMode] = useState("login");
  const [authUsername, setAuthUsername] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [userAuthError, setUserAuthError] = useState("");

  const [title, setTitle] = useState("");
  const [foodType, setFoodType] = useState("Veg");
  const [qty, setQty] = useState("");
  const [location, setLocation] = useState("");
  const [expiry, setExpiry] = useState("");
  const [note, setNote] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [foodTypeFilter, setFoodTypeFilter] = useState("All");
  const [urgentOnly, setUrgentOnly] = useState(false);

  const [claimVolunteers, setClaimVolunteers] = useState({});
  const [verifyInputs, setVerifyInputs] = useState({});
  const [notice, setNotice] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const [volName, setVolName] = useState("");
  const [volArea, setVolArea] = useState("");
  const [volVehicle, setVolVehicle] = useState("");
  const [volPhone, setVolPhone] = useState("");
  const [volPhoto, setVolPhoto] = useState("");
  const [volPhotoFile, setVolPhotoFile] = useState("");

  const [adminUnlocked, setAdminUnlocked] = useState(
    () => sessionStorage.getItem(ADMIN_AUTH_KEY) === "true"
  );
  const [passcode, setPasscode] = useState("");
  const [loginError, setLoginError] = useState(false);

  useEffect(() => {
    localStorage.setItem(DONATIONS_KEY, JSON.stringify(donations));
  }, [donations]);

  useEffect(() => {
    localStorage.setItem(VOLUNTEERS_KEY, JSON.stringify(volunteers));
  }, [volunteers]);

  useEffect(() => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }, [users]);

  function handleSelectAreaFilter(areaName) {
    const cleanArea = (areaName || "").trim();
    const isAlreadySelected =
      cleanArea && searchQuery.trim().toLowerCase() === cleanArea.toLowerCase();

    if (isAlreadySelected) {
      setSearchQuery("");
      setPage("donations");
      setNotice("Area filter cleared. Showing all donations.");
      return;
    }

    setSearchQuery(cleanArea);
    setPage("donations");
    setNotice(`Filtered donations by area: ${cleanArea}.`);
  }

  function pushAuditLog(message) {
    setActivityLogs((prev) => [
      { id: Date.now() + Math.random(), time: nowTimeLabel(), text: message },
      ...prev.slice(0, 11),
    ]);
  }

  function setUnlockedState(nextUnlocked) {
    sessionStorage.setItem(ADMIN_AUTH_KEY, nextUnlocked ? "true" : "false");
    setAdminUnlocked(nextUnlocked);
  }

  function handleUserAuthSubmit(e) {
    e.preventDefault();
    const cleanUser = authUsername.trim();
    const cleanPass = authPassword.trim();
    if (!cleanUser || !cleanPass) return;

    if (authMode === "register") {
      const exists = users.some(
        (u) => u.username.toLowerCase() === cleanUser.toLowerCase()
      );
      if (exists) {
        setUserAuthError("Username already exists. Please login.");
        return;
      }
      setUsers((prev) => [...prev, { username: cleanUser, password: cleanPass }]);
      sessionStorage.setItem(CURRENT_USER_KEY, cleanUser);
      setCurrentUser(cleanUser);
      setAuthUsername("");
      setAuthPassword("");
      setUserAuthError("");
      setView("user");
      setPage("home");
      setNotice(`Welcome to FoodSurplus, ${cleanUser}.`);
      pushAuditLog(`New user account registered: ${cleanUser}`);
      return;
    }

    const matched = users.find(
      (u) =>
        u.username.toLowerCase() === cleanUser.toLowerCase() &&
        u.password === cleanPass
    );
    if (!matched) {
      setUserAuthError("Invalid username or password.");
      return;
    }

    sessionStorage.setItem(CURRENT_USER_KEY, matched.username);
    setCurrentUser(matched.username);
    setAuthUsername("");
    setAuthPassword("");
    setUserAuthError("");
    setView("user");
    setPage("home");
    setNotice(`Signed in as ${matched.username}.`);
    pushAuditLog(`User signed in: ${matched.username}`);
  }

  function handleEntryAdminLogin(e) {
    e.preventDefault();
    if (passcode.trim() === ADMIN_PASSCODE) {
      setLoginError(false);
      setPasscode("");
      setUnlockedState(true);
      setView("admin");
      setNotice("Admin panel unlocked.");
      pushAuditLog("Admin authenticated and opened Control Portal.");
    } else {
      setLoginError(true);
    }
  }

  function handleUserLogout() {
    sessionStorage.removeItem(CURRENT_USER_KEY);
    setCurrentUser("");
    setView("user");
    setPage("home");
    setNotice("");
  }

  function handleAdminLogout() {
    setUnlockedState(false);
    setView("user");
    setEntrySide("admin");
    setNotice("");
  }

  function handlePhotoFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setVolPhotoFile(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  function handleAdminLogin(e) {
    e.preventDefault();
    if (passcode.trim() === ADMIN_PASSCODE) {
      setLoginError(false);
      setPasscode("");
      setUnlockedState(true);
      setNotice("Admin panel unlocked.");
      pushAuditLog("Admin unlocked Control Portal.");
    } else {
      setLoginError(true);
    }
  }

  function handleResetSampleData() {
    const ok = window.confirm(
      "Load/restore full sample dataset for donations and volunteers?"
    );
    if (!ok) return;
    setDonations(defaultDonations);
    setVolunteers(defaultVolunteers);
    setClaimVolunteers({});
    setVerifyInputs({});
    setUrgentOnly(false);
    setNotice(
      `Loaded full dataset: ${defaultDonations.length} donations & ${defaultVolunteers.length} volunteers.`
    );
    pushAuditLog(
      `Loaded full dataset (${defaultDonations.length} donations, ${defaultVolunteers.length} volunteers).`
    );
  }

  function handleExportDatasetJson() {
    const payload = JSON.stringify({ donations, volunteers }, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "foodsurplus-dataset.json";
    link.click();
    URL.revokeObjectURL(url);
    setNotice("Exported current dataset to foodsurplus-dataset.json.");
    pushAuditLog("Exported JSON dataset snapshot.");
  }

  function handleImportDatasetFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "{}"));
        if (Array.isArray(parsed.donations)) {
          setDonations(parsed.donations);
        }
        if (Array.isArray(parsed.volunteers)) {
          setVolunteers(parsed.volunteers);
        }
        setNotice(`Imported dataset from "${file.name}".`);
        pushAuditLog(`Imported JSON dataset from "${file.name}".`);
      } catch {
        setNotice("Invalid JSON file format.");
      }
      e.target.value = "";
    };
    reader.readAsText(file);
  }

  function addDonation(e) {
    e.preventDefault();
    if (!title.trim() || !qty.trim() || !location.trim() || !expiry.trim()) return;
    const cleanTitle = title.trim();
    const combinedNote = currentUser
      ? note.trim()
        ? `${note.trim()} (By ${currentUser})`
        : `Posted by ${currentUser}`
      : note.trim();

    const newPost = {
      id: Date.now(),
      title: cleanTitle,
      foodType,
      qty: qty.trim(),
      location: location.trim(),
      expiry: expiry.trim(),
      note: combinedNote,
      status: "Available",
      assignedVolunteer: "",
      pickupCode: generatePickupCode(),
    };
    const aiInfo = analyzeDonationWithAI(newPost, volunteers);
    setDonations((prev) => [newPost, ...prev]);
    setTitle("");
    setFoodType("Veg");
    setQty("");
    setLocation("");
    setExpiry("");
    setNote("");
    setNotice(
      `Posted "${cleanTitle}" (${newPost.pickupCode}) • AI Freshness: ${aiInfo.freshnessScore}% • ${aiInfo.aiAction}`
    );
    pushAuditLog(
      `Posted "${cleanTitle}" in ${newPost.location} (${aiInfo.urgency}).`
    );
  }

  function selectVolunteerForDonation(id, volNameValue) {
    setClaimVolunteers((prev) => ({ ...prev, [id]: volNameValue }));
  }

  function claimDonation(id, forcedVolunteerName) {
    const targetItem = donations.find((d) => d.id === id);
    const aiInfo = targetItem
      ? analyzeDonationWithAI(targetItem, volunteers)
      : { bestVolunteer: null };
    const chosenVol =
      forcedVolunteerName ||
      claimVolunteers[id] ||
      aiInfo.bestVolunteer?.name ||
      volunteers[0]?.name ||
      "Assigned Volunteer";

    setDonations((prev) =>
      prev.map((d) =>
        d.id === id
          ? {
              ...d,
              status: "Claimed",
              assignedVolunteer: chosenVol,
              pickupCode: d.pickupCode || generatePickupCode(),
            }
          : d
      )
    );
    setNotice(
      `Claimed by ${chosenVol}. Use code ${targetItem?.pickupCode || ""} to verify pickup.`
    );
    pushAuditLog(`"${targetItem?.title || "Donation"}" claimed for ${chosenVol}.`);
  }

  function handleAutoDispatchAll() {
    let assignedCount = 0;
    setDonations((prev) =>
      prev.map((d) => {
        if (d.status === "Picked Up" || d.assignedVolunteer) return d;
        const ai = analyzeDonationWithAI(d, volunteers);
        if (!ai.bestVolunteer) return d;
        assignedCount += 1;
        return {
          ...d,
          assignedVolunteer: ai.bestVolunteer.name,
          status: d.status === "Available" ? "Approved" : d.status,
        };
      })
    );
    const msg =
      assignedCount > 0
        ? `AI Auto-Dispatched ${assignedCount} donation(s) to optimal available volunteers.`
        : "All active donations already have assigned volunteers.";
    setNotice(msg);
    pushAuditLog(msg);
  }

  function handleVerifyCode(item) {
    const entered = (verifyInputs[item.id] || "").trim().toUpperCase();
    const expected = (item.pickupCode || "").trim().toUpperCase();
    if (!entered) {
      setNotice("Enter the pickup verification code first.");
      return;
    }
    if (entered !== expected) {
      setNotice(`Code mismatch for "${item.title}". Check code ${expected}.`);
      return;
    }
    setDonations((prev) =>
      prev.map((d) => (d.id === item.id ? { ...d, status: "Picked Up" } : d))
    );
    setVerifyInputs((prev) => ({ ...prev, [item.id]: "" }));
    setNotice(`Code ${expected} verified! "${item.title}" marked Picked Up.`);
    pushAuditLog(`Verified pickup code ${expected} for "${item.title}".`);
  }

  function assignOrUpdateVolunteer(id, volNameValue) {
    const target = donations.find((d) => d.id === id);
    setDonations((prev) =>
      prev.map((d) =>
        d.id === id ? { ...d, assignedVolunteer: volNameValue } : d
      )
    );
    if (volNameValue) {
      setNotice(`Assigned volunteer: ${volNameValue}.`);
      pushAuditLog(
        `Assigned ${volNameValue} to "${target?.title || "Donation"}".`
      );
    }
  }

  function approveDonation(id) {
    const targetItem = donations.find((d) => d.id === id);
    const aiInfo = targetItem
      ? analyzeDonationWithAI(targetItem, volunteers)
      : { bestVolunteer: null };
    const fallbackVol =
      aiInfo.bestVolunteer?.name || volunteers[0]?.name || "Assigned Volunteer";

    setDonations((prev) =>
      prev.map((d) =>
        d.id === id
          ? {
              ...d,
              status: "Approved",
              assignedVolunteer: d.assignedVolunteer || fallbackVol,
              pickupCode: d.pickupCode || generatePickupCode(),
            }
          : d
      )
    );
    setNotice("Donation approved.");
    pushAuditLog(`Approved "${targetItem?.title || "Donation"}".`);
  }

  function markPickedUp(id) {
    const targetItem = donations.find((d) => d.id === id);
    const aiInfo = targetItem
      ? analyzeDonationWithAI(targetItem, volunteers)
      : { bestVolunteer: null };
    const fallbackVol =
      aiInfo.bestVolunteer?.name || volunteers[0]?.name || "Assigned Volunteer";

    setDonations((prev) =>
      prev.map((d) =>
        d.id === id
          ? {
              ...d,
              status: "Picked Up",
              assignedVolunteer: d.assignedVolunteer || fallbackVol,
              pickupCode: d.pickupCode || generatePickupCode(),
            }
          : d
      )
    );
    setNotice("Donation verified and marked Picked Up.");
    pushAuditLog(`Marked "${targetItem?.title || "Donation"}" as Picked Up.`);
  }

  function deleteDonation(id) {
    const targetItem = donations.find((d) => d.id === id);
    setDonations((prev) => prev.filter((d) => d.id !== id));
    setNotice("Donation removed.");
    pushAuditLog(`Deleted "${targetItem?.title || "Donation"}".`);
  }

  function addVolunteer(e) {
    e.preventDefault();
    if (!volName.trim() || !volArea.trim() || !volVehicle.trim() || !volPhone.trim()) return;
    const cleanName = volName.trim();
    setVolunteers((prev) => [
      {
        id: Date.now(),
        name: cleanName,
        area: volArea.trim(),
        vehicle: volVehicle.trim(),
        phone: volPhone.trim(),
        available: true,
        photo: volPhotoFile || volPhoto.trim() || DEFAULT_PHOTO,
      },
      ...prev,
    ]);
    setVolName("");
    setVolArea("");
    setVolVehicle("");
    setVolPhone("");
    setVolPhoto("");
    setVolPhotoFile("");
    setNotice(`Volunteer "${cleanName}" added as Available.`);
    pushAuditLog(`Registered new volunteer: ${cleanName} (${volArea.trim()}).`);
  }

  function toggleVolunteerAvailability(id) {
    let updatedName = "";
    let nextAvail = true;
    setVolunteers((prev) =>
      prev.map((v) => {
        if (v.id !== id) return v;
        updatedName = v.name;
        nextAvail = v.available === false;
        return { ...v, available: nextAvail };
      })
    );
    if (updatedName) {
      const statusLabel = nextAvail ? "Available" : "On Delivery";
      setNotice(`${updatedName} is now ${statusLabel}.`);
      pushAuditLog(`Volunteer ${updatedName} set to ${statusLabel}.`);
    }
  }

  function deleteVolunteer(id) {
    const target = volunteers.find((v) => v.id === id);
    setVolunteers((prev) => prev.filter((v) => v.id !== id));
    setNotice("Volunteer removed.");
    pushAuditLog(`Removed volunteer: ${target?.name || "Volunteer"}.`);
  }

  const total = donations.length;
  const available = donations.filter((d) => d.status === "Available").length;
  const pickedUpCount = donations.filter((d) => d.status === "Picked Up").length;
  const totalEstimatedMeals = donations.reduce(
    (sum, item) => sum + analyzeDonationWithAI(item, volunteers).estimatedMeals,
    0
  );
  const totalCo2SavedKg = Number(
    donations
      .reduce(
        (sum, item) => sum + analyzeDonationWithAI(item, volunteers).estimatedCo2Kg,
        0
      )
      .toFixed(1)
  );
  const urgentCount = donations.filter(
    (item) =>
      item.status === "Available" &&
      analyzeDonationWithAI(item, volunteers).urgency === "High Urgency"
  ).length;
  const availableVolunteersCount = volunteers.filter(
    (v) => v.available !== false
  ).length;

  const areaBreakdown = buildAreaBreakdown(donations, volunteers);

  const spotlightDonation =
    donations.find((d) => d.status === "Available") || donations[0] || null;
  const spotlightAI = spotlightDonation
    ? analyzeDonationWithAI(spotlightDonation, volunteers)
    : null;

  function renderAreaBreakdownCard(clickableArea = false) {
    return (
      <div className="card" style={{ marginTop: "16px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "8px",
            marginBottom: "12px",
          }}
        >
          <h3 style={{ margin: 0 }}>Area-Wise Distribution Breakdown</h3>
          {clickableArea && searchQuery.trim() && (
            <button
              type="button"
              className="nav-btn"
              onClick={() => setSearchQuery("")}
            >
              Clear Filter ({searchQuery.trim()})
            </button>
          )}
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
            gap: "10px",
          }}
        >
          {areaBreakdown.map((row) => {
            const isSelected =
              clickableArea &&
              searchQuery.trim().toLowerCase() === row.area.toLowerCase();

            return (
              <div
                key={row.area}
                role={clickableArea ? "button" : undefined}
                tabIndex={clickableArea ? 0 : undefined}
                onClick={
                  clickableArea
                    ? () => handleSelectAreaFilter(row.area)
                    : undefined
                }
                onKeyDown={
                  clickableArea
                    ? (e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleSelectAreaFilter(row.area);
                        }
                      }
                    : undefined
                }
                style={{
                  border: isSelected
                    ? "2px solid var(--food-green-dark)"
                    : "1px solid rgba(21, 128, 61, 0.18)",
                  borderRadius: "12px",
                  padding: "10px 12px",
                  background: isSelected
                    ? "rgba(21, 128, 61, 0.14)"
                    : "rgba(21, 128, 61, 0.05)",
                  cursor: clickableArea ? "pointer" : "default",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "6px",
                  }}
                >
                  <strong style={{ color: "var(--food-green-dark)" }}>{row.area}</strong>
                  {row.urgentCount > 0 && (
                    <span className="ai-tag">{row.urgentCount} Urgent</span>
                  )}
                </div>
                <div style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                  <div>
                    <strong>Posts:</strong> {row.donationsCount} •{" "}
                    <strong>~Meals:</strong> {row.estimatedMeals}
                  </div>
                  <div>
                    <strong>Avail. Volunteers:</strong> {row.availableVolunteers}
                  </div>
                  {clickableArea && (
                    <div
                      style={{
                        marginTop: "4px",
                        fontSize: "0.76rem",
                        color: "var(--food-green-dark)",
                        fontWeight: 600,
                      }}
                    >
                      {isSelected ? "Active filter (click to clear)" : "Click to filter"}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Dedicated standalone Admin Side view
  if (view === "admin") {
    return (
      <div className="container">
        <header className="navbar">
          <div className="brand-wrap">
            <FoodSurplusLogo size={40} />
            <div className="brand-text">
              <span className="brand-title">FoodSurplus Admin</span>
              <span className="brand-sub">Dedicated Control Side</span>
            </div>
          </div>

          <div className="nav-links">
            {adminUnlocked && (
              <>
                <button
                  type="button"
                  className="primary-btn"
                  onClick={handleAutoDispatchAll}
                >
                  AI Auto-Dispatch All
                </button>
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={handleResetSampleData}
                >
                  Load Full Dataset
                </button>
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => importInputRef.current?.click()}
                >
                  Import JSON
                </button>
                <input
                  ref={importInputRef}
                  type="file"
                  accept="application/json,.json"
                  style={{ display: "none" }}
                  onChange={handleImportDatasetFile}
                />
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={handleExportDatasetJson}
                >
                  Export JSON
                </button>
                <button
                  type="button"
                  className="delete-btn"
                  onClick={handleAdminLogout}
                >
                  Logout Admin
                </button>
              </>
            )}
          </div>
        </header>

        {notice && (
          <div className="card notice-banner">
            <span>{notice}</span>
            <button type="button" className="nav-btn" onClick={() => setNotice("")}>
              Dismiss
            </button>
          </div>
        )}

        {!adminUnlocked ? (
          <section className="card admin-login-card">
            <span className="pill-tag">Admin Side Access</span>
            <h2>Admin Passcode Login</h2>
            <form className="admin-login-form" onSubmit={handleAdminLogin}>
              <input
                type="password"
                placeholder="Admin Passcode"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                required
              />
              <button type="submit" className="primary-btn">
                Open Admin Side
              </button>
            </form>
            {loginError && (
              <p className="error-text">Incorrect passcode. Please try again.</p>
            )}
          </section>
        ) : (
          <section>
            <div className="stats-row">
              <div className="stat-card">
                <h3>Total Posts ({pickedUpCount} Picked Up)</h3>
                <p>{total}</p>
              </div>
              <div className="stat-card">
                <h3>AI Urgent Pickups</h3>
                <p>{urgentCount}</p>
              </div>
              <div className="stat-card">
                <h3>Est. CO2e Prevented</h3>
                <p>{totalCo2SavedKg} kg</p>
              </div>
            </div>

            {renderAreaBreakdownCard(false)}

            <div className="card" style={{ marginTop: "16px", marginBottom: "18px" }}>
              <h3 style={{ margin: "0 0 10px 0" }}>Live System Audit Log</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                {activityLogs.map((log) => (
                  <div
                    key={log.id}
                    style={{
                      fontSize: "0.84rem",
                      color: "var(--text-muted)",
                      padding: "6px 10px",
                      borderRadius: "8px",
                      background: "rgba(21, 128, 61, 0.06)",
                    }}
                  >
                    <strong style={{ color: "var(--food-green-dark)" }}>
                      [{log.time}]
                    </strong>{" "}
                    {log.text}
                  </div>
                ))}
              </div>
            </div>

            <h2 className="section-title">Manage Food Donations (AI Priority View)</h2>
            <div className="cards-grid">
              {donations.length === 0 ? (
                <div className="card">
                  <p>No food donations found.</p>
                </div>
              ) : (
                donations.map((item) => {
                  const ai = analyzeDonationWithAI(item, volunteers);
                  return (
                    <div key={item.id} className="card">
                      <div className="card-badges">
                        <span className={`badge ${item.status.replace(/\s+/g, "-")}`}>
                          {item.status}
                        </span>
                        <span className="food-type-tag">
                          {item.foodType || "Veg"}
                        </span>
                        <span className="ai-tag">
                          AI: {ai.urgency} ({ai.freshnessScore}% Fresh)
                        </span>
                      </div>
                      <h3>{item.title}</h3>
                      <p>
                        <strong>Pickup Code:</strong> {item.pickupCode || "FS-0000"}
                      </p>
                      <p>
                        <strong>Quantity:</strong> {item.qty} (~{ai.estimatedMeals} Meals •{" "}
                        {ai.estimatedCo2Kg} kg CO2e)
                      </p>
                      <p>
                        <strong>Location:</strong> {item.location}
                      </p>
                      <p>
                        <strong>Expiry:</strong> {item.expiry}
                      </p>
                      {item.note && (
                        <p>
                          <strong>Pickup Note:</strong> {item.note}
                        </p>
                      )}
                      <p>
                        <strong>AI Action:</strong> {ai.aiAction}
                      </p>
                      {ai.bestVolunteer && (
                        <p className="ai-insight">
                          <strong>AI Best Match:</strong> {ai.bestVolunteer.name} —{" "}
                          {ai.matchReason}
                        </p>
                      )}
                      <p>
                        <strong>Assigned Volunteer:</strong>{" "}
                        {item.assignedVolunteer || "Unassigned"}
                      </p>
                      <div className="assign-row">
                        <select
                          value={item.assignedVolunteer || ""}
                          onChange={(e) =>
                            assignOrUpdateVolunteer(item.id, e.target.value)
                          }
                          aria-label="Assign Volunteer"
                        >
                          <option value="">Select Volunteer</option>
                          {volunteers.map((v) => (
                            <option key={v.id} value={v.name}>
                              {v.name} ({v.area}) —{" "}
                              {v.available === false ? "On Delivery" : "Available"}
                            </option>
                          ))}
                        </select>
                        {ai.bestVolunteer && (
                          <button
                            type="button"
                            className="secondary-btn"
                            onClick={() =>
                              assignOrUpdateVolunteer(item.id, ai.bestVolunteer.name)
                            }
                          >
                            AI Auto-Assign
                          </button>
                        )}
                      </div>
                      <div className="admin-actions">
                        <button
                          type="button"
                          className="approve-btn"
                          onClick={() => approveDonation(item.id)}
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          className="pickup-btn"
                          onClick={() => markPickedUp(item.id)}
                        >
                          Mark Picked Up
                        </button>
                        <button
                          type="button"
                          className="delete-btn"
                          onClick={() => deleteDonation(item.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <h2 className="section-title" style={{ marginTop: "24px" }}>
              Registered Volunteers
            </h2>
            <div className="cards-grid">
              {volunteers.length === 0 ? (
                <div className="card">
                  <p>No volunteers registered yet.</p>
                </div>
              ) : (
                volunteers.map((vol) => {
                  const isAvail = vol.available !== false;
                  return (
                    <div key={vol.id} className="card">
                      <div className="vol-card-top">
                        <img
                          src={vol.photo || DEFAULT_PHOTO}
                          alt={vol.name}
                          className="vol-avatar"
                          onError={(e) => {
                            e.currentTarget.src = DEFAULT_PHOTO;
                          }}
                        />
                        <div>
                          <h3>{vol.name}</h3>
                          <span className="vol-role-tag">
                            {isAvail ? "Available" : "On Delivery"}
                          </span>
                        </div>
                      </div>
                      <p>
                        <strong>Area:</strong> {vol.area}
                      </p>
                      <p>
                        <strong>Vehicle:</strong> {vol.vehicle}
                      </p>
                      <p>
                        <strong>Phone:</strong> {vol.phone}
                      </p>
                      <div className="admin-actions">
                        <button
                          type="button"
                          className="secondary-btn"
                          onClick={() => toggleVolunteerAvailability(vol.id)}
                        >
                          {isAvail ? "Set On Delivery" : "Set Available"}
                        </button>
                        <button
                          type="button"
                          className="delete-btn"
                          onClick={() => deleteVolunteer(vol.id)}
                        >
                          Remove Volunteer
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </section>
        )}
      </div>
    );
  }

  // Entry Gate when not signed in as User: choose User Login/Sign Up or separate Admin Side login
  if (!currentUser) {
    return (
      <div className="container">
        <section
          className="card"
          style={{
            maxWidth: "820px",
            margin: "36px auto",
            padding: "28px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "26px",
            alignItems: "center",
          }}
        >
          <div
            style={{
              background:
                "linear-gradient(145deg, rgba(21, 128, 61, 0.12), rgba(22, 163, 74, 0.04))",
              border: "1px solid rgba(21, 128, 61, 0.18)",
              borderRadius: "16px",
              padding: "22px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <FoodSurplusLogo size={50} />
              <div>
                <h2 style={{ margin: 0, fontSize: "1.45rem" }}>FoodSurplus</h2>
                <span
                  style={{
                    fontSize: "0.82rem",
                    color: "var(--food-green-dark)",
                    fontWeight: 600,
                  }}
                >
                  Smart Surplus Food & Volunteer Network
                </span>
              </div>
            </div>

            <p
              style={{
                marginTop: "14px",
                fontSize: "0.9rem",
                lineHeight: 1.55,
                color: "var(--text-muted)",
              }}
            >
              Connect surplus meals with nearby volunteers, track freshness in real
              time, and prevent food waste across your city.
            </p>

            <div
              style={{
                marginTop: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                fontSize: "0.84rem",
                fontWeight: 600,
                color: "var(--food-green-dark)",
              }}
            >
              <span>• Separate User Side & Admin Control Side</span>
              <span>• Verified Pickup Codes & Volunteer Dispatch</span>
              <span>• Meals & CO2e Waste Prevention Tracking</span>
            </div>
          </div>

          <div>
            <div style={{ display: "flex", gap: "8px", marginBottom: "14px" }}>
              <button
                type="button"
                className={entrySide === "user" ? "primary-btn" : "secondary-btn"}
                onClick={() => {
                  setEntrySide("user");
                  setLoginError(false);
                }}
              >
                User Side
              </button>
              <button
                type="button"
                className={entrySide === "admin" ? "primary-btn" : "secondary-btn"}
                onClick={() => {
                  setEntrySide("admin");
                  setUserAuthError("");
                }}
              >
                Admin Side
              </button>
            </div>

            {entrySide === "admin" ? (
              <div>
                <h3 style={{ margin: "0 0 12px 0", fontSize: "1.2rem" }}>
                  Admin Side Login
                </h3>
                <form
                  className="admin-login-form"
                  onSubmit={handleEntryAdminLogin}
                  style={{ marginTop: 0 }}
                >
                  <input
                    type="password"
                    placeholder="Admin Passcode"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    required
                  />
                  <button type="submit" className="primary-btn">
                    Open Admin Side
                  </button>
                </form>
                {loginError && (
                  <p className="error-text">Incorrect admin passcode.</p>
                )}
              </div>
            ) : (
              <div>
                <div style={{ display: "flex", gap: "8px", marginBottom: "14px" }}>
                  <button
                    type="button"
                    className={
                      authMode === "login" ? "secondary-btn" : "nav-btn"
                    }
                    onClick={() => {
                      setAuthMode("login");
                      setUserAuthError("");
                    }}
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    className={
                      authMode === "register" ? "secondary-btn" : "nav-btn"
                    }
                    onClick={() => {
                      setAuthMode("register");
                      setUserAuthError("");
                    }}
                  >
                    Create Account
                  </button>
                </div>

                <h3 style={{ margin: "0 0 12px 0", fontSize: "1.2rem" }}>
                  {authMode === "register" ? "Create User Account" : "User Sign In"}
                </h3>

                <form
                  className="admin-login-form"
                  onSubmit={handleUserAuthSubmit}
                  style={{ marginTop: 0 }}
                >
                  <input
                    type="text"
                    placeholder="Username"
                    value={authUsername}
                    onChange={(e) => setAuthUsername(e.target.value)}
                    required
                  />
                  <input
                    type="password"
                    placeholder="Password"
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    required
                  />
                  <button type="submit" className="primary-btn">
                    {authMode === "register"
                      ? "Sign Up & Open User Side"
                      : "Open User Side"}
                  </button>
                </form>

                {userAuthError && <p className="error-text">{userAuthError}</p>}
              </div>
            )}
          </div>
        </section>
      </div>
    );
  }

  const summaryText = `Food Surplus AI Impact: ${total} listings (${available} available, ${urgentCount} urgent), ~${totalEstimatedMeals} estimated meals, ${totalCo2SavedKg} kg CO2e prevented, ${availableVolunteersCount}/${volunteers.length} volunteers available.`;

  function handleCopyImpactSummary() {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(summaryText).catch(() => {});
    }
    setNotice(summaryText);
  }

  const filteredDonations = donations.filter((item) => {
    const q = searchQuery.trim().toLowerCase();
    const currentType = item.foodType || "Veg";
    const ai = analyzeDonationWithAI(item, volunteers);
    const matchesText =
      !q ||
      item.location.toLowerCase().includes(q) ||
      item.title.toLowerCase().includes(q) ||
      currentType.toLowerCase().includes(q) ||
      (item.note || "").toLowerCase().includes(q) ||
      (item.pickupCode || "").toLowerCase().includes(q) ||
      (item.assignedVolunteer || "").toLowerCase().includes(q);
    const matchesStatus = statusFilter === "All" || item.status === statusFilter;
    const matchesType = foodTypeFilter === "All" || currentType === foodTypeFilter;
    const matchesUrgent = !urgentOnly || ai.urgency === "High Urgency";
    return matchesText && matchesStatus && matchesType && matchesUrgent;
  });

  // Dedicated User Side view
  return (
    <div className="container">
      <header className="navbar">
        <div className="brand-wrap">
          <FoodSurplusLogo size={40} />
          <div className="brand-text">
            <span className="brand-title">FoodSurplus</span>
            <span className="brand-sub">{currentUser}</span>
          </div>
        </div>

        <nav className="nav-links">
          <button
            type="button"
            className={`nav-btn ${page === "home" ? "active" : ""}`}
            onClick={() => setPage("home")}
          >
            Home
          </button>
          <button
            type="button"
            className={`nav-btn ${page === "donations" ? "active" : ""}`}
            onClick={() => setPage("donations")}
          >
            Donations
          </button>
          <button
            type="button"
            className={`nav-btn ${page === "gallery" ? "active" : ""}`}
            onClick={() => setPage("gallery")}
          >
            Gallery
          </button>
          <button
            type="button"
            className={`nav-btn ${page === "volunteer" ? "active" : ""}`}
            onClick={() => setPage("volunteer")}
          >
            Volunteer
          </button>
          <button
            type="button"
            className={`nav-btn ${page === "about" ? "active" : ""}`}
            onClick={() => setPage("about")}
          >
            About
          </button>
          <button
            type="button"
            className="secondary-btn"
            onClick={handleUserLogout}
          >
            Logout
          </button>
        </nav>
      </header>

      {notice && (
        <div className="card notice-banner">
          <span>{notice}</span>
          <button type="button" className="nav-btn" onClick={() => setNotice("")}>
            Dismiss
          </button>
        </div>
      )}

      {page === "home" && (
        <section>
          <div className="card hero-card">
            <span className="pill-tag">AI Freshness & Carbon Impact Tracker</span>
            <h1>Turn Surplus Meals Into Hope</h1>
            <p>
              Smart AI scores food freshness, matches available volunteers, verifies
              pickup codes, and tracks meals plus CO2e prevented in real time.
            </p>
            <div className="hero-actions">
              <button
                type="button"
                className="primary-btn"
                onClick={() => setPage("donations")}
              >
                Post or Claim Food
              </button>
              <button
                type="button"
                className="secondary-btn"
                onClick={() => setPage("volunteer")}
              >
                Join as Volunteer
              </button>
              <button
                type="button"
                className="secondary-btn"
                onClick={handleCopyImpactSummary}
              >
                Share Impact Summary
              </button>
            </div>
          </div>

          <div className="stats-row">
            <div className="stat-card">
              <h3>Available Now ({urgentCount} Urgent)</h3>
              <p>{available}</p>
            </div>
            <div className="stat-card">
              <h3>AI Est. Meals Impact</h3>
              <p>~{totalEstimatedMeals}</p>
            </div>
            <div className="stat-card">
              <h3>Est. CO2e Prevented</h3>
              <p>{totalCo2SavedKg} kg</p>
            </div>
          </div>

          {/* Side-by-Side Photo + Live AI Rescue Spotlight */}
          <div
            className="card"
            style={{
              marginTop: "16px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
              gap: "20px",
              alignItems: "center",
            }}
          >
            <div
              style={{
                borderRadius: "14px",
                overflow: "hidden",
                border: "1px solid rgba(21, 128, 61, 0.18)",
              }}
            >
              <img
                src={SPOTLIGHT_PHOTO}
                alt="Community volunteers preparing and sharing fresh meals"
                style={{
                  width: "100%",
                  height: "250px",
                  objectFit: "cover",
                  display: "block",
                }}
                onError={(e) => {
                  e.currentTarget.src = DEFAULT_PHOTO;
                }}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <span className="pill-tag">Live Rescue Spotlight</span>
              {spotlightDonation && spotlightAI ? (
                <>
                  <h3 style={{ margin: 0, fontSize: "1.2rem" }}>
                    {spotlightDonation.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--text-muted)" }}>
                    <strong>Area:</strong> {spotlightDonation.location} •{" "}
                    <strong>Qty:</strong> {spotlightDonation.qty} •{" "}
                    <strong>Expiry:</strong> {spotlightDonation.expiry}
                  </p>
                  <p style={{ margin: 0, fontSize: "0.88rem" }}>
                    <strong>AI Status:</strong> {spotlightAI.urgency} (
                    {spotlightAI.freshnessScore}% Fresh) •{" "}
                    <strong>Code:</strong> {spotlightDonation.pickupCode}
                  </p>
                  <div
                    style={{
                      background: "rgba(21, 128, 61, 0.08)",
                      borderRadius: "10px",
                      padding: "10px 12px",
                      fontSize: "0.84rem",
                      color: "var(--food-green-dark)",
                      fontWeight: 600,
                    }}
                  >
                    ✓ Sealed containers • ✓ Verified code handover • ✓{" "}
                    {availableVolunteersCount} volunteers active
                  </div>
                  <div className="hero-actions" style={{ marginTop: "4px" }}>
                    <button
                      type="button"
                      className="primary-btn"
                      onClick={() => setPage("donations")}
                    >
                      View & Claim in Donations
                    </button>
                  </div>
                </>
              ) : (
                <p>No active donations right now. Post a meal to start a rescue.</p>
              )}
            </div>
          </div>

          {renderAreaBreakdownCard(true)}
        </section>
      )}

      {page === "donations" && (
        <section>
          <form className="card form-card" onSubmit={addDonation}>
            <h2>Post a New Food Donation (AI Auto-Prioritized)</h2>
            <div className="form-grid">
              <input
                type="text"
                placeholder="Food name (e.g., Dal-Rice, Roti)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
              <select
                value={foodType}
                onChange={(e) => setFoodType(e.target.value)}
                aria-label="Food Type"
              >
                <option value="Veg">Veg</option>
                <option value="Non-Veg">Non-Veg</option>
                <option value="Packaged">Packaged</option>
              </select>
              <input
                type="text"
                placeholder="Quantity (e.g., 25 Plates / 5 kg)"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Location / Area"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Expiry time (e.g., In 1 hour)"
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Pickup note (Optional, e.g., Gate 2)"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>
            <button type="submit" className="primary-btn">
              Post Donation
            </button>
          </form>

          <h2 className="section-title">Available Food Donations</h2>

          <div
            className="card"
            style={{
              marginBottom: "12px",
              display: "flex",
              flexWrap: "wrap",
              gap: "14px",
              justifyContent: "space-between",
              fontSize: "0.86rem",
              fontWeight: 600,
              color: "var(--food-green-dark)",
            }}
          >
            <span>Showing: {filteredDonations.length} of {total} listings</span>
            <span>High Urgency: {urgentCount}</span>
            <span>Picked Up: {pickedUpCount}</span>
            <span>Est. Meals: ~{totalEstimatedMeals}</span>
          </div>

          <div className="card filter-bar">
            <input
              type="text"
              placeholder="Search by location, food, code, or volunteer"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <select
              value={foodTypeFilter}
              onChange={(e) => setFoodTypeFilter(e.target.value)}
            >
              <option value="All">All Types</option>
              <option value="Veg">Veg</option>
              <option value="Non-Veg">Non-Veg</option>
              <option value="Packaged">Packaged</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Available">Available</option>
              <option value="Claimed">Claimed</option>
              <option value="Approved">Approved</option>
              <option value="Picked Up">Picked Up</option>
            </select>
          </div>

          <div className="hero-actions" style={{ marginBottom: "14px" }}>
            <button
              type="button"
              className={urgentOnly ? "primary-btn" : "secondary-btn"}
              onClick={() => setUrgentOnly((prev) => !prev)}
            >
              {urgentOnly ? "Showing: High Urgency Only" : "Filter: High Urgency"}
            </button>
          </div>

          <div className="cards-grid">
            {filteredDonations.length === 0 ? (
              <div className="card">
                <p>No matching food donations found.</p>
              </div>
            ) : (
              filteredDonations.map((item) => {
                const ai = analyzeDonationWithAI(item, volunteers);
                const selectedVol =
                  claimVolunteers[item.id] ||
                  ai.bestVolunteer?.name ||
                  volunteers[0]?.name ||
                  "";

                return (
                  <div key={item.id} className="card">
                    <div className="card-badges">
                      <span className={`badge ${item.status.replace(/\s+/g, "-")}`}>
                        {item.status}
                      </span>
                      <span className="food-type-tag">
                        {item.foodType || "Veg"}
                      </span>
                      <span className="ai-tag">
                        AI: {ai.urgency} • {ai.freshnessScore}% Fresh
                      </span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>
                      <strong>Pickup Code:</strong> {item.pickupCode || "FS-0000"}
                    </p>
                    <p>
                      <strong>Quantity:</strong> {item.qty} (~{ai.estimatedMeals} Meals •{" "}
                      {ai.estimatedCo2Kg} kg CO2e)
                    </p>
                    <p>
                      <strong>Location:</strong> {item.location}
                    </p>
                    <p>
                      <strong>Expiry:</strong> {item.expiry}
                    </p>
                    {item.note && (
                      <p>
                        <strong>Pickup Note:</strong> {item.note}
                      </p>
                    )}
                    <p>
                      <strong>AI Action:</strong> {ai.aiAction}
                    </p>
                    {ai.bestVolunteer && item.status === "Available" && (
                      <p className="ai-insight">
                        <strong>AI Suggested Volunteer:</strong>{" "}
                        {ai.bestVolunteer.name} ({ai.matchReason})
                      </p>
                    )}
                    {item.assignedVolunteer && (
                      <p>
                        <strong>Assigned Volunteer:</strong> {item.assignedVolunteer}
                      </p>
                    )}
                    {item.status === "Available" && (
                      <div className="claim-box">
                        <select
                          value={selectedVol}
                          onChange={(e) =>
                            selectVolunteerForDonation(item.id, e.target.value)
                          }
                          aria-label="Choose Pickup Volunteer"
                        >
                          {volunteers.map((v) => (
                            <option key={v.id} value={v.name}>
                              {v.name} ({v.area}) —{" "}
                              {v.available === false ? "Busy" : "Available"}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          className="claim-btn"
                          onClick={() => claimDonation(item.id, selectedVol)}
                        >
                          Claim Pickup
                        </button>
                      </div>
                    )}
                    {(item.status === "Claimed" || item.status === "Approved") && (
                      <div className="claim-box">
                        <input
                          type="text"
                          placeholder={`Enter code (e.g., ${item.pickupCode})`}
                          value={verifyInputs[item.id] || ""}
                          onChange={(e) =>
                            setVerifyInputs((prev) => ({
                              ...prev,
                              [item.id]: e.target.value,
                            }))
                          }
                        />
                        <button
                          type="button"
                          className="secondary-btn"
                          onClick={() => handleVerifyCode(item)}
                        >
                          Verify Pickup
                        </button>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </section>
      )}

      {page === "gallery" && (
        <section>
          <div className="card gallery-intro">
            <h2>Community Impact Gallery</h2>
            <p>
              Snapshots from meal drives, packed food boxes, and volunteer pickups across
              neighborhoods.
            </p>
          </div>

          <div className="gallery-grid">
            {galleryItems.map((photo, idx) => (
              <article key={idx} className="gallery-card">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  onError={(e) => {
                    e.currentTarget.src = DEFAULT_PHOTO;
                  }}
                />
                <div className="gallery-caption">
                  <h3>{photo.title}</h3>
                  <p>{photo.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {page === "volunteer" && (
        <section>
          <form className="card form-card" onSubmit={addVolunteer}>
            <h2>
              Register as a Pickup Volunteer ({availableVolunteersCount} Available Now)
            </h2>
            <div className="form-grid">
              <input
                type="text"
                placeholder="Full Name"
                value={volName}
                onChange={(e) => setVolName(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Preferred Area"
                value={volArea}
                onChange={(e) => setVolArea(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Vehicle (e.g., Bike, Car)"
                value={volVehicle}
                onChange={(e) => setVolVehicle(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Contact Number"
                value={volPhone}
                onChange={(e) => setVolPhone(e.target.value)}
                required
              />
              <input
                type="url"
                placeholder="Photo URL (Optional)"
                value={volPhoto}
                onChange={(e) => setVolPhoto(e.target.value)}
              />
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoFileChange}
              />
            </div>
            <button type="submit" className="primary-btn">
              Join Volunteer List
            </button>
          </form>

          <h2 className="section-title">Active Volunteers</h2>
          <div className="cards-grid">
            {volunteers.map((vol) => {
              const isAvail = vol.available !== false;
              return (
                <div key={vol.id} className="card">
                  <div className="vol-card-top">
                    <img
                      src={vol.photo || DEFAULT_PHOTO}
                      alt={vol.name}
                      className="vol-avatar"
                      onError={(e) => {
                        e.currentTarget.src = DEFAULT_PHOTO;
                      }}
                    />
                    <div>
                      <h3>{vol.name}</h3>
                      <span className="vol-role-tag">
                        {isAvail ? "Available" : "On Delivery"}
                      </span>
                    </div>
                  </div>
                  <p>
                    <strong>Area:</strong> {vol.area}
                  </p>
                  <p>
                    <strong>Vehicle:</strong> {vol.vehicle}
                  </p>
                  <p>
                    <strong>Phone:</strong> {vol.phone}
                  </p>
                  <div className="admin-actions">
                    <button
                      type="button"
                      className="secondary-btn"
                      onClick={() => toggleVolunteerAvailability(vol.id)}
                    >
                      {isAvail ? "Mark On Delivery" : "Mark Available"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {page === "about" && (
        <section>
          <div className="card about-hero">
            <span className="pill-tag">Why We Built This</span>
            <h2>No Good Meal Should End Up in the Bin</h2>
            <p className="about-lead">
              Every day, surplus food from gatherings, hostels, and eateries goes unused
              while families and daily-wage workers nearby look for a nutritious meal.
              Our AI-assisted platform bridges that gap in minutes.
            </p>

            <div className="highlight-banner">
              <div>
                <strong>{total} Active Listings</strong>
                <span>{available} open for immediate pickup</span>
              </div>
              <div>
                <strong>~{totalEstimatedMeals} Meals Tracked</strong>
                <span>Estimated servings across current entries</span>
              </div>
              <div>
                <strong>{totalCo2SavedKg} kg CO2e Impact</strong>
                <span>Projected emissions prevented from waste</span>
              </div>
            </div>
          </div>

          <div className="info-grid" style={{ marginBottom: "14px" }}>
            <div className="card info-box">
              <h3>01. Freshness & Expiry Check</h3>
              <p>
                Share cooked Veg, Non-Veg, or Packaged items with clear expiry windows
                so urgent food moves first.
              </p>
            </div>
            <div className="card info-box">
              <h3>02. Hygienic Handover</h3>
              <p>
                Keep food covered and sealed in clean containers with pickup codes ready
                for verified volunteer collection.
              </p>
            </div>
            <div className="card info-box">
              <h3>03. Transparent Tracking</h3>
              <p>
                Admins verify assignments and status updates from Available to Claimed,
                Approved, and Picked Up.
              </p>
            </div>
          </div>

          <div className="card">
            <h2 className="section-title" style={{ marginBottom: "10px" }}>
              Quick FAQs
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {aboutFaqs.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.q}
                    style={{
                      border: "1px solid rgba(21, 128, 61, 0.2)",
                      borderRadius: "10px",
                      padding: "10px 12px",
                      background: "rgba(255, 255, 255, 0.65)",
                    }}
                  >
                    <button
                      type="button"
                      className="nav-btn"
                      style={{
                        width: "100%",
                        textAlign: "left",
                        padding: "2px 4px",
                        color: "var(--food-green-dark)",
                        fontWeight: 700,
                      }}
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    >
                      {isOpen ? "− " : "+ "}
                      {item.q}
                    </button>
                    {isOpen && (
                      <p
                        style={{
                          marginTop: "6px",
                          paddingLeft: "8px",
                          fontSize: "0.86rem",
                          color: "var(--text-muted)",
                        }}
                      >
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}