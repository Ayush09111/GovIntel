
import { Scheme, DistrictStat } from './types';

export const SCHEMES: Scheme[] = [
  // --- 1. AGRICULTURE & FARMERS WELFARE ---
  {
    id: 'pm-kisan',
    name: 'PM-Kisan Samman Nidhi',
    nameHi: 'पीएम-किसान सम्मान निधि',
    category: 'Agriculture',
    description: 'Direct income support of ₹6000 per year to all landholding farmer families.',
    descriptionHi: 'सभी भूमिधारक किसान परिवारों को प्रति वर्ष ₹6000 की प्रत्यक्ष आय सहायता।',
    benefits: 'Cash benefit of ₹6,000 per year in three equal installments directly into bank accounts.',
    benefitsHi: 'प्रति वर्ष ₹6,000 का नकद लाभ तीन समान किस्तों में सीधे बैंक खातों में।',
    icon: '🌾',
    eligibilityRules: { isFarmer: true, landOwnedMax: 5, excludesInstitutional: true }
    // applicableStates undefined means National
  },
  {
    id: 'pmfby',
    name: 'PM Fasal Bima Yojana',
    nameHi: 'प्रधानमंत्री फसल बीमा योजना',
    category: 'Agriculture',
    description: 'Comprehensive crop insurance against failure of the crop due to non-preventable risks.',
    descriptionHi: 'गैर-निवारणीय जोखिमों के कारण फसल की विफलता के खिलाफ व्यापक फसल बीमा।',
    benefits: 'Insurance coverage and financial support to the farmers in the event of failure of any of the notified crop.',
    benefitsHi: 'अधिसूचित फसल की विफलता की स्थिति में किसानों को बीमा कवरेज और वित्तीय सहायता।',
    icon: '⛈️',
    eligibilityRules: { isFarmer: true, notifiedCropArea: true }
  },
  {
    id: 'kcc',
    name: 'Kisan Credit Card (KCC)',
    nameHi: 'किसान क्रेडिट कार्ड (केसीसी)',
    category: 'Agriculture',
    description: 'Providing adequate and timely credit support to the farmers for their cultivation.',
    descriptionHi: 'किसानों को उनकी खेती के लिए पर्याप्त और समय पर ऋण सहायता प्रदान करना।',
    benefits: 'Credit for purchase of seeds, fertilizers, pesticides etc. and cash for other needs.',
    benefitsHi: 'बीज, उर्वरक, कीटनाशक आदि की खरीद के लिए ऋण और अन्य जरूरतों के लिए नकद।',
    icon: '💳',
    eligibilityRules: { isFarmer: true, minAge: 18, maxAge: 75 }
  },
  {
    id: 'pmksy',
    name: 'PM Krishi Sinchai Yojana',
    nameHi: 'पीएम कृषि सिंचाई योजना',
    category: 'Agriculture',
    description: 'Focuses on improving water use efficiency through "Per Drop More Crop".',
    descriptionHi: '"प्रति बूंद अधिक फसल" के माध्यम से जल उपयोग दक्षता में सुधार पर ध्यान केंद्रित करता है।',
    benefits: 'Subsidies for micro-irrigation systems (drip and sprinkler) to save water and increase yield.',
    benefitsHi: 'पानी बचाने और उपज बढ़ाने के लिए सूक्ष्म सिंचाई प्रणालियों (ड्रिप और स्प्रिंकलर) के लिए सब्सिडी।',
    icon: '💧',
    eligibilityRules: { isFarmer: true, cultivableLand: true }
  },

  // --- 2. FINANCE, BANKING & INSURANCE ---
  {
    id: 'pmjdy',
    name: 'Pradhan Mantri Jan Dhan Yojana',
    nameHi: 'प्रधानमंत्री जन धन योजना',
    category: 'Finance',
    description: 'National Mission for Financial Inclusion to ensure access to financial services.',
    descriptionHi: 'वित्तीय सेवाओं तक पहुंच सुनिश्चित करने के लिए वित्तीय समावेशन का राष्ट्रीय मिशन।',
    benefits: 'Zero balance savings account, accidental insurance cover of ₹2 Lakh, and overdraft facility.',
    benefitsHi: 'जीरो बैलेंस बचत खाता, ₹2 लाख का दुर्घटना बीमा कवर और ओवरड्राफ्ट सुविधा।',
    icon: '🏦',
    eligibilityRules: { minAge: 10, nationality: 'Indian', hasNoAccount: true }
  },
  {
    id: 'pm-mudra',
    name: 'PM Mudra Yojana',
    nameHi: 'पीएम मुद्रा योजना',
    category: 'Finance',
    description: 'Loans up to ₹10 lakh for small/micro enterprises (Shishu, Kishore, Tarun).',
    descriptionHi: 'छोटे/सूक्ष्म उद्यमों (शिशु, किशोर, तरुण) के लिए ₹10 लाख तक का ऋण।',
    benefits: 'Collateral-free loans for non-farm small/micro enterprises to start or expand business.',
    benefitsHi: 'व्यवसाय शुरू करने या विस्तार करने के लिए गैर-कृषि लघु/सूक्ष्म उद्यमों के लिए संपार्श्विक-मुक्त ऋण।',
    icon: '💰',
    eligibilityRules: { isEntrepreneur: true, loanRequirementMax: 1000000 }
  },
  {
    id: 'apy',
    name: 'Atal Pension Yojana',
    nameHi: 'अटल पेंशन योजना',
    category: 'Finance',
    description: 'Pension scheme for unorganized sector workers focused on income security in old age.',
    descriptionHi: 'वृद्धावस्था में आय सुरक्षा पर केंद्रित असंगठित क्षेत्र के श्रमिकों के लिए पेंशन योजना।',
    benefits: 'Fixed monthly pension ranging from ₹1,000 to ₹5,000 after the age of 60.',
    benefitsHi: '60 वर्ष की आयु के बाद ₹1,000 से ₹5,000 तक की निश्चित मासिक पेंशन।',
    icon: '👵',
    eligibilityRules: { minAge: 18, maxAge: 40, isTaxpayer: false }
  },
  {
    id: 'pmsby',
    name: 'PM Suraksha Bima Yojana',
    nameHi: 'पीएम सुरक्षा बीमा योजना',
    category: 'Finance',
    description: 'Accidental death/disability cover of ₹2 lakh for a premium of ₹20/year.',
    descriptionHi: '₹20/वर्ष के प्रीमियम पर ₹2 लाख का दुर्घटना मृत्यु/विकलांगता कवर।',
    benefits: 'Financial protection in case of accidental death or permanent total disability.',
    benefitsHi: 'दुर्घटना मृत्यु या स्थायी पूर्ण विकलांगता के मामले में वित्तीय सुरक्षा।',
    icon: '🛡️',
    eligibilityRules: { minAge: 18, maxAge: 70, hasBankAccount: true }
  },

  // --- 3. HEALTH & SANITATION ---
  {
    id: 'ayushman-bharat',
    name: 'Ayushman Bharat (PM-JAY)',
    nameHi: 'आयुष्मान भारत (पीएम-जेएवाई)',
    category: 'Health',
    description: 'World\'s largest health insurance scheme providing ₹5 lakh cover per family.',
    descriptionHi: 'प्रति परिवार ₹5 लाख का कवर प्रदान करने वाली दुनिया की सबसे बड़ी स्वास्थ्य बीमा योजना।',
    benefits: 'Cashless and paperless access to health services at hospitals for the bottom 40% population.',
    benefitsHi: 'निचले 40% आबादी के लिए अस्पतालों में स्वास्थ्य सेवाओं तक कैशलेस और पेपरलेस पहुंच।',
    icon: '🏥',
    eligibilityRules: { isBPL: true, isSociallyBackward: true }
  },
  {
    id: 'swachh-bharat',
    name: 'Swachh Bharat Mission',
    nameHi: 'स्वच्छ भारत मिशन',
    category: 'Sanitation',
    description: 'Focuses on sanitation, toilet construction, and waste management to make India ODF.',
    descriptionHi: 'भारत को ओडीएफ बनाने के लिए स्वच्छता, शौचालय निर्माण और अपशिष्ट प्रबंधन पर ध्यान केंद्रित करता है।',
    benefits: 'Financial assistance for construction of Individual Household Latrines (IHHL).',
    benefitsHi: 'व्यक्तिगत घरेलू शौचालयों (IHHL) के निर्माण के लिए वित्तीय सहायता।',
    icon: '🧹',
    eligibilityRules: { hasNoToilet: true, isBPL: true }
  },
  {
    id: 'jal-jeevan',
    name: 'Jal Jeevan Mission',
    nameHi: 'जल जीवन मिशन',
    category: 'Health',
    description: 'Aims to provide tap water connection to every rural household by 2024.',
    descriptionHi: '2024 तक प्रत्येक ग्रामीण परिवार को नल के पानी का कनेक्शन प्रदान करना।',
    benefits: 'Safe and adequate drinking water through individual household tap connections.',
    benefitsHi: 'व्यक्तिगत घरेलू नल कनेक्शन के माध्यम से सुरक्षित और पर्याप्त पेयजल।',
    icon: '🚰',
    eligibilityRules: { isRural: true, hasNoTapConnection: true }
  },

  // --- 4. WOMEN & CHILD DEVELOPMENT ---
  {
    id: 'ssy',
    name: 'Sukanya Samriddhi Yojana',
    nameHi: 'सुकन्या समृद्धि योजना',
    category: 'Women & Child',
    description: 'Small savings scheme for the girl child to meet education and marriage expenses.',
    descriptionHi: 'बालिका की शिक्षा और विवाह खर्चों को पूरा करने के लिए छोटी बचत योजना।',
    benefits: 'High interest rate savings account with tax benefits under 80C for girl child.',
    benefitsHi: 'बालिका के लिए 80C के तहत कर लाभ के साथ उच्च ब्याज दर बचत खाता।',
    icon: '👧',
    eligibilityRules: { gender: 'Female', maxAge: 10 }
  },
  {
    id: 'pm-matru-vandana',
    name: 'PM Matru Vandana Yojana',
    nameHi: 'प्रधानमंत्री मातृ वंदना योजना',
    category: 'Women & Child',
    description: 'Maternity benefit program providing cash incentives to pregnant/lactating women.',
    descriptionHi: 'गर्भवती/स्तनपान कराने वाली महिलाओं को नकद प्रोत्साहन प्रदान करने वाला मातृत्व लाभ कार्यक्रम।',
    benefits: 'Cash incentive of ₹5,000 for the first child to offset wage loss and ensure nutrition.',
    benefitsHi: 'मजदूरी के नुकसान की भरपाई और पोषण सुनिश्चित करने के लिए पहले बच्चे के लिए ₹5,000 का नकद प्रोत्साहन।',
    icon: '🤱',
    eligibilityRules: { gender: 'Female', pregnantStatus: true, firstChildOnly: true }
  },
  {
    id: 'kanyashree-prakalpa',
    name: 'Kanyashree Prakalpa',
    nameHi: 'कन्याश्री प्रकल्प',
    category: 'Women & Child',
    description: 'Incentivizing schooling for teen girls and delaying their marriage.',
    descriptionHi: 'किशोर लड़कियों के लिए स्कूली शिक्षा को प्रोत्साहित करना और उनके विवाह में देरी करना।',
    benefits: 'Annual scholarship and one-time grant for continuing education.',
    benefitsHi: 'सतत शिक्षा के लिए वार्षिक छात्रवृत्ति और एकमुश्त अनुदान।',
    icon: '👩‍🎓',
    applicableStates: ['West Bengal'],
    eligibilityRules: { gender: 'Female', minAge: 13, maxAge: 18, isStudent: true }
  },
  {
    id: 'ladli-laxmi',
    name: 'Ladli Laxmi Yojana',
    nameHi: 'लाड़ली लक्ष्मी योजना',
    category: 'Women & Child',
    description: 'Improving girl child health and educational status in Madhya Pradesh.',
    descriptionHi: 'मध्य प्रदेश में बालिका स्वास्थ्य और शैक्षिक स्थिति में सुधार।',
    benefits: 'Financial assistance linked to birth, education, and marriage.',
    benefitsHi: 'जन्म, शिक्षा और विवाह से जुड़ी वित्तीय सहायता।',
    icon: '🎀',
    applicableStates: ['Madhya Pradesh'],
    eligibilityRules: { gender: 'Female', isMPResident: true }
  },

  // --- 5. EDUCATION, SKILLS & EMPLOYMENT ---
  {
    id: 'mgnrega',
    name: 'MGNREGA Employment',
    nameHi: 'मनरेगा रोजगार',
    category: 'Employment',
    description: 'Guarantees 100 days of wage employment in a financial year to rural households.',
    descriptionHi: 'ग्रामीण परिवारों को एक वित्तीय वर्ष में 100 दिनों के मजदूरी रोजगार की गारंटी देता है।',
    benefits: 'Guaranteed manual labor work and wages directly paid into the laborer\'s bank account.',
    benefitsHi: 'गारंटीकृत शारीरिक श्रम कार्य और मजदूर के बैंक खाते में सीधे भुगतान की जाने वाली मजदूरी।',
    icon: '🚜',
    eligibilityRules: { minAge: 18, isRural: true, willingManualLabor: true }
  },
  {
    id: 'pm-vishwakarma',
    name: 'PM Vishwakarma',
    nameHi: 'पीएम विश्वकर्मा',
    category: 'Employment',
    description: 'Support and skill up-gradation for traditional artisans and craftspeople.',
    descriptionHi: 'पारंपरिक कारीगरों और शिल्पकारों के लिए सहायता और कौशल उन्नयन।',
    icon: '🛠️',
    eligibilityRules: { occupation: ['Artisan', 'Carpenter', 'Blacksmith', 'Potter', 'Tailor'], minAge: 18 }
  },
  {
    id: 'pmkvy',
    name: 'PM Kaushal Vikas Yojana',
    nameHi: 'प्रधानमंत्री कौशल विकास योजना',
    category: 'Skills',
    description: 'Skill certification scheme to enable youth to take up industry-relevant skill training.',
    descriptionHi: 'युवाओं को उद्योग-प्रासंगिक कौशल प्रशिक्षण लेने में सक्षम बनाने के लिए कौशल प्रमाणन योजना।',
    benefits: 'Short term training and recognition of prior learning with government certification.',
    benefitsHi: 'अल्पकालिक प्रशिक्षण और सरकारी प्रमाणन के साथ पूर्व शिक्षण की मान्यता।',
    icon: '🎓',
    eligibilityRules: { minAge: 15, maxAge: 45, isUnemployed: true }
  },

  // --- 6. HOUSING & INFRASTRUCTURE ---
  {
    id: 'pmay-g',
    name: 'PM Awas Yojana (Gramin)',
    nameHi: 'पीएम आवास योजना (ग्रामीण)',
    category: 'Housing',
    description: '"Housing for All" providing financial assistance for building pucca houses.',
    descriptionHi: '"सभी के लिए आवास" पक्के घर बनाने के लिए वित्तीय सहायता प्रदान करना।',
    benefits: 'Financial assistance of ₹1.2 Lakh (plains) to ₹1.3 Lakh (hilly areas) for house construction.',
    benefitsHi: 'घर निर्माण के लिए ₹1.2 लाख (मैदानी) से ₹1.3 लाख (पहाड़ी क्षेत्र) की वित्तीय सहायता।',
    icon: '🏠',
    eligibilityRules: { isRural: true, ownsPuccaHouse: false, maxIncome: 150000 }
  },
  {
    id: 'pm-surya-ghar',
    name: 'PM Surya Ghar: Muft Bijli Yojana',
    nameHi: 'पीएम सूर्य घर: मुफ्त बिजली योजना',
    category: 'Energy',
    description: 'Provides free electricity (up to 300 units) via rooftop solar panels.',
    descriptionHi: 'रूफटॉप सोलर पैनल के माध्यम से मुफ्त बिजली (300 यूनिट तक) प्रदान करता है।',
    benefits: 'Subsidy for solar panel installation and free electricity for the household.',
    benefitsHi: 'सोलर पैनल स्थापना के लिए सब्सिडी और परिवार के लिए मुफ्त बिजली।',
    icon: '☀️',
    eligibilityRules: { hasRooftopSpace: true, ownsHouse: true }
  },
  {
    id: 'pm-ujjwala',
    name: 'PM Ujjwala Yojana',
    nameHi: 'पीएम उज्ज्वला योजना',
    category: 'Energy',
    description: 'Provides LPG connections to women from BPL households for clean cooking fuel.',
    descriptionHi: 'स्वच्छ रसोई ईंधन के लिए बीपीएल परिवारों की महिलाओं को एलपीजी कनेक्शन प्रदान करता है।',
    benefits: 'Deposit-free LPG connection and financial support for the first refill and stove.',
    benefitsHi: 'जमा-मुक्त एलपीजी कनेक्शन और पहली रिफिल और स्टोव के लिए वित्तीय सहायता।',
    icon: '🔥',
    eligibilityRules: { gender: 'Female', isBPL: true, minAge: 18, hasNoLPG: true }
  },

  // --- 8. SOCIAL WELFARE ---
  {
    id: 'pm-svanidhi',
    name: 'PM SVANidhi',
    nameHi: 'पीएम स्वनिधि',
    category: 'Welfare',
    description: 'Micro-credit facility for street vendors to resume their livelihoods.',
    descriptionHi: 'रेहड़ी-पटरी वालों के लिए अपनी आजीविका फिर से शुरू करने के लिए सूक्ष्म ऋण सुविधा।',
    benefits: 'Initial working capital loan of up to ₹10,000 with interest subsidy.',
    benefitsHi: 'ब्याज सब्सिडी के साथ ₹10,000 तक का प्रारंभिक कार्यशील पूंजी ऋण।',
    icon: '🛒',
    eligibilityRules: { isStreetVendor: true }
  },
  {
    id: 'ant-anna',
    name: 'Antyodaya Anna Yojana (AAY)',
    nameHi: 'अंत्योदय अन्न योजना',
    category: 'Welfare',
    description: 'Highly subsidized food grains for the poorest of the poor families.',
    descriptionHi: 'गरीब से गरीब परिवारों के लिए अत्यधिक रियायती खाद्यान्न।',
    benefits: '35 kg of food grains per month at highly subsidized rates (₹3/kg rice, ₹2/kg wheat).',
    benefitsHi: 'अत्यधिक रियायती दरों पर प्रति माह 35 किलोग्राम खाद्यान्न (₹3/किलोग्राम चावल, ₹2/किलोग्राम गेहूं)।',
    icon: '🌾',
    eligibilityRules: { isPoorestOfPoor: true, isBPL: true }
  }
];

// Comprehensive All-India Geo-Data
export const INDIAN_STATES_DATA: Record<string, string[]> = {
  "Andaman and Nicobar Islands": ["Nicobar", "North and Middle Andaman", "South Andaman"],
  "Andhra Pradesh": ["Anantapur", "Chittoor", "East Godavari", "Guntur", "Krishna", "Kurnool", "Prakasam", "Srikakulam", "Visakhapatnam", "Vizianagaram", "West Godavari", "YSR Kadapa"],
  "Arunachal Pradesh": ["Anjaw", "Changlang", "Dibang Valley", "East Kameng", "East Siang", "Kamle", "Kra Daadi", "Kurung Kumey", "Lepa Rada", "Lohit", "Longding", "Lower Dibang Valley", "Lower Siang", "Lower Subansiri", "Namsai", "Pakke Kessang", "Papum Pare", "Shi Yomi", "Siang", "Tawang", "Tirap", "Upper Siang", "Upper Subansiri", "West Kameng", "West Siang"],
  "Assam": ["Baksa", "Barpeta", "Biswanath", "Bongaigaon", "Cachar", "Charaideo", "Chirang", "Darrang", "Dhemaji", "Dhubri", "Dibrugarh", "Dima Hasao", "Goalpara", "Golaghat", "Hailakandi", "Hojai", "Jorhat", "Kamrup", "Kamrup Metropolitan", "Karbi Anglong", "Karimganj", "Kokrajhar", "Lakhimpur", "Majuli", "Morigaon", "Nagaon", "Nalbari", "Sivasagar", "Sonitpur", "South Salmara-Mankachar", "Tinsukia", "Udalguri", "West Karbi Anglong"],
  "Bihar": ["Araria", "Arwal", "Aurangabad", "Banka", "Begusarai", "Bhagalpur", "Bhojpur", "Buxar", "Darbhanga", "East Champaran", "Gaya", "Gopalganj", "Jamui", "Jehanabad", "Kaimur", "Katihar", "Khagaria", "Kishanganj", "Lakhisarai", "Madhepura", "Madhubani", "Munger", "Muzaffarpur", "Nalanda", "Nawada", "Patna", "Purnia", "Rohtas", "Saharsa", "Samastipur", "Saran", "Sheikhpura", "Sheohar", "Sitamarhi", "Siwan", "Supaul", "Vaishali", "West Champaran"],
  "Chandigarh": ["Chandigarh"],
  "Chhattisgarh": ["Balod", "Baloda Bazar", "Balrampur", "Bastar", "Bemetara", "Bijapur", "Bilaspur", "Dantewada", "Dhamtari", "Durg", "Gariaband", "Janjgir-Champa", "Jashpur", "Kabirdham", "Kanker", "Kondagaon", "Korba", "Koriya", "Mahasamund", "Mungeli", "Narayanpur", "Raigarh", "Raipur", "Rajnandgaon", "Sukma", "Surajpur", "Surguja"],
  "Dadra and Nagar Haveli and Daman and Diu": ["Dadra and Nagar Haveli", "Daman", "Diu"],
  "Delhi": ["Central Delhi", "East Delhi", "New Delhi", "North Delhi", "North East Delhi", "North West Delhi", "Shahdara", "South Delhi", "South East Delhi", "South West Delhi", "West Delhi"],
  "Goa": ["North Goa", "South Goa"],
  "Gujarat": ["Ahmedabad", "Amreli", "Anand", "Aravalli", "Banaskantha", "Bharuch", "Bhavnagar", "Botad", "Chhota Udepur", "Dahod", "Dang", "Devbhumi Dwarka", "Gandhinagar", "Gir Somnath", "Jamnagar", "Junagadh", "Kheda", "Kutch", "Mahisagar", "Mehsana", "Morbi", "Narmada", "Navsari", "Panchmahal", "Patan", "Porbandar", "Rajkot", "Sabarkantha", "Surat", "Surendranagar", "Tapi", "Vadodara", "Valsad"],
  "Haryana": ["Ambala", "Bhiwani", "Charkhi Dadri", "Faridabad", "Fatehabad", "Gurugram", "Hisar", "Jhajjar", "Jind", "Kaithal", "Karnal", "Kurukshetra", "Mahendragarh", "Nuh", "Palwal", "Panchkula", "Panipat", "Rewari", "Rohtak", "Sirsa", "Sonipat", "Yamunanagar"],
  "Himachal Pradesh": ["Bilaspur", "Chamba", "Hamirpur", "Kangra", "Kinnaur", "Kullu", "Lahaul and Spiti", "Mandi", "Shimla", "Sirmaur", "Solan", "Una"],
  "Jammu and Kashmir": ["Anantnag", "Bandipora", "Baramulla", "Budgam", "Doda", "Ganderbal", "Jammu", "Kathua", "Kishtwar", "Kulgam", "Kupwara", "Poonch", "Pulwama", "Rajouri", "Ramban", "Reasi", "Samba", "Shopian", "Srinagar", "Udhampur"],
  "Jharkhand": ["Bokaro", "Chatra", "Deoghar", "Dhanbad", "Dumka", "East Singhbhum", "Garhwa", "Giridih", "Godda", "Gumla", "Hazaribagh", "Jamtara", "Khunti", "Koderma", "Latehar", "Lohardaga", "Pakur", "Palamu", "Ramgarh", "Ranchi", "Sahebganj", "Saraikela Kharsawan", "Simdega", "West Singhbhum"],
  "Karnataka": ["Bagalkot", "Ballari", "Belagavi", "Bengaluru Rural", "Bengaluru Urban", "Bidar", "Chamarajanagar", "Chikkaballapur", "Chikkamagaluru", "Chitradurga", "Dakshina Kannada", "Davanagere", "Dharwad", "Gadag", "Hassan", "Haveri", "Kalaburagi", "Kodagu", "Kolar", "Koppal", "Mandya", "Mysuru", "Raichur", "Ramanagara", "Shivamogga", "Tumakuru", "Udupi", "Uttara Kannada", "Vijayapura", "Yadgir"],
  "Kerala": ["Alappuzha", "Ernakulam", "Idukki", "Kannur", "Kasaragod", "Kollam", "Kottayam", "Kozhikode", "Malappuram", "Palakkad", "Pathanamthitta", "Thiruvananthapuram", "Thrissur", "Wayanad"],
  "Ladakh": ["Kargil", "Leh"],
  "Lakshadweep": ["Lakshadweep"],
  "Madhya Pradesh": ["Agar Malwa", "Alirajpur", "Anuppur", "Ashoknagar", "Balaghat", "Barwani", "Betul", "Bhind", "Bhopal", "Burhanpur", "Chhatarpur", "Chhindwara", "Damoh", "Datia", "Dewas", "Dhar", "Dindori", "Guna", "Gwalior", "Harda", "Hoshangabad", "Indore", "Jabalpur", "Jhabua", "Katni", "Khandwa", "Khargone", "Mandla", "Mandsaur", "Morena", "Narsinghpur", "Neemuch", "Panna", "Raisen", "Rajgarh", "Ratlam", "Rewa", "Sagar", "Satna", "Sehore", "Seoni", "Shahdol", "Shajapur", "Sheopur", "Shivpuri", "Sidhi", "Singrauli", "Tikamgarh", "Ujjain", "Umaria", "Vidisha"],
  "Maharashtra": ["Ahmednagar", "Akola", "Amravati", "Aurangabad", "Beed", "Bhandara", "Buldhana", "Chandrapur", "Dhule", "Gadchiroli", "Gondia", "Hingoli", "Jalgaon", "Jalna", "Kolhapur", "Latur", "Mumbai City", "Mumbai Suburban", "Nagpur", "Nanded", "Nandurbar", "Nashik", "Osmanabad", "Palghar", "Parbhani", "Pune", "Raigad", "Ratnagiri", "Sangli", "Satara", "Sindhudurg", "Solapur", "Thane", "Wardha", "Washim", "Yavatmal"],
  "Manipur": ["Bishnupur", "Chandel", "Churachandpur", "Imphal East", "Imphal West", "Jiribam", "Kakching", "Kamjong", "Kangpokpi", "Noney", "Pherzawl", "Senapati", "Tamenglong", "Tengnoupal", "Thoubal", "Ukhrul"],
  "Meghalaya": ["East Garo Hills", "East Jaintia Hills", "East Khasi Hills", "North Garo Hills", "Ri Bhoi", "South Garo Hills", "South West Garo Hills", "South West Khasi Hills", "West Garo Hills", "West Jaintia Hills", "West Khasi Hills"],
  "Mizoram": ["Aizawl", "Champhai", "Hnahthial", "Khawzawl", "Kolasib", "Lawngtlai", "Lunglei", "Mamit", "Saiha", "Saitual", "Serchhip"],
  "Nagaland": ["Dimapur", "Kiphire", "Kohima", "Longleng", "Mokokchung", "Mon", "Noklak", "Peren", "Phek", "Tuensang", "Wokha", "Zunheboto"],
  "Odisha": ["Angul", "Balangir", "Balasore", "Bargarh", "Bhadrak", "Boudh", "Cuttack", "Deogarh", "Dhenkanal", "Gajapati", "Ganjam", "Jagatsinghpur", "Jajpur", "Jharsuguda", "Kalahandi", "Kandhamal", "Kendrapara", "Kendujhar", "Khordha", "Koraput", "Malkangiri", "Mayurbhanj", "Nabarangpur", "Nayagarh", "Nuapada", "Puri", "Rayagada", "Sambalpur", "Subarnapur", "Sundargarh"],
  "Puducherry": ["Karaikal", "Mahe", "Puducherry", "Yanam"],
  "Punjab": ["Amritsar", "Barnala", "Bathinda", "Faridkot", "Fatehgarh Sahib", "Fazilka", "Ferozepur", "Gurdaspur", "Hoshiarpur", "Jalandhar", "Kapurthala", "Ludhiana", "Mansa", "Moga", "Muktsar", "Pathankot", "Patiala", "Rupnagar", "Sahibzada Ajit Singh Nagar", "Sangrur", "Shahid Bhagat Singh Nagar", "Sri Muktsar Sahib", "Tarn Taran"],
  "Rajasthan": ["Ajmer", "Alwar", "Banswara", "Baran", "Barmer", "Bharatpur", "Bhilwara", "Bikaner", "Bundi", "Chittorgarh", "Churu", "Dausa", "Dholpur", "Dungarpur", "Hanumangarh", "Jaipur", "Jaisalmer", "Jalore", "Jhalawar", "Jhunjhunu", "Jodhpur", "Karauli", "Kota", "Nagaur", "Pali", "Pratapgarh", "Rajsamand", "Sawai Madhopur", "Sikar", "Sirohi", "Sri Ganganagar", "Tonk", "Udaipur"],
  "Sikkim": ["East Sikkim", "North Sikkim", "South Sikkim", "West Sikkim"],
  "Tamil Nadu": ["Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore", "Dharmapuri", "Dindigul", "Erode", "Kallakurichi", "Kanchipuram", "Kanyakumari", "Karur", "Krishnagiri", "Madurai", "Mayiladuthurai", "Nagapattinam", "Namakkal", "Nilgiris", "Perambalur", "Pudukkottai", "Ramanathapuram", "Ranipet", "Salem", "Sivaganga", "Tenkasi", "Thanjavur", "Theni", "Thoothukudi", "Tiruchirappalli", "Tirunelveli", "Tirupathur", "Tiruppur", "Tiruvallur", "Tiruvannamalai", "Tiruvarur", "Vellore", "Viluppuram", "Virudhunagar"],
  "Telangana": ["Adilabad", "Bhadradri Kothagudem", "Hyderabad", "Jagtial", "Jangaon", "Jayashankar Bhupalpally", "Jogulamba Gadwal", "Kamareddy", "Karimnagar", "Khammam", "Kumuram Bheem", "Mahabubabad", "Mahabubnagar", "Mancherial", "Medak", "Medchal–Malkajgiri", "Mulugu", "Nagarkurnool", "Nalgonda", "Narayanpet", "Nirmal", "Nizamabad", "Peddapalli", "Rajanna Sircilla", "Rangareddy", "Sangareddy", "Siddipet", "Suryapet", "Vikarabad", "Wanaparthy", "Warangal Rural", "Warangal Urban", "Yadadri Bhuvanagiri"],
  "Tripura": ["Dhalai", "Gomati", "Khowai", "North Tripura", "Sepahijala", "South Tripura", "Unakoti", "West Tripura"],
  "Uttar Pradesh": ["Agra", "Aligarh", "Allahabad", "Ambedkar Nagar", "Amethi", "Amroha", "Auraiya", "Azamgarh", "Baghpat", "Bahraich", "Ballia", "Balrampur", "Banda", "Barabanki", "Bareilly", "Basti", "Bhadohi", "Bijnor", "Budaun", "Bulandshahr", "Chandauli", "Chitrakoot", "Deoria", "Etah", "Etawah", "Faizabad", "Farrukhabad", "Fateहपुर", "Firozabad", "Gautam Buddha Nagar", "Ghaziabad", "Ghazipur", "Gonda", "Gorakhpur", "Hamirpur", "Hapur", "Hardoi", "Hathras", "Jalaun", "Jaunpur", "Jhansi", "Kannauj", "Kanpur Dehat", "Kanpur Nagar", "Kasganj", "Kaushambi", "Kheri", "Kushinagar", "Lalitpur", "Lucknow", "Maharajganj", "Mahoba", "Mainpuri", "Mathura", "Mau", "Meerut", "Mirzapur", "Moradabad", "Muzaffarnagar", "Pilibhit", "Pratapgarh", "Raebareli", "Rampur", "Saharanpur", "Sambhal", "Sant Kabir Nagar", "Shahjahanpur", "Shamli", "Shravasti", "Siddharthnagar", "Sitapur", "Sonbhadra", "Sultanpur", "Unnao", "Varanasi"],
  "Uttarakhand": ["Almora", "Bageshwar", "Chamoli", "Champawat", "Dehradun", "Haridwar", "Nainital", "Pauri Garhwal", "Pithoragarh", "Rudraprayag", "Tehri Garhwal", "Udham Singh Nagar", "Uttarkashi"],
  "West Bengal": ["Alipurduar", "Bankura", "Birbhum", "Cooch Behar", "Dakshin Dinajpur", "Darjeeling", "Hooghly", "Howrah", "Jalpaiguri", "Jhargram", "Kalimpong", "Kolkata", "Malda", "Murshidabad", "Nadia", "North 24 Parganas", "Paschim Bardhaman", "Paschim Medinipur", "Purba Bardhaman", "Purba Medinipur", "Purulia", "South 24 Parganas", "Uttar Dinajpur"]
};

export const ALL_INDIA_DISTRICTS: DistrictStat[] = [
  { name: 'Varanasi', state: 'Uttar Pradesh', apps: 4500, rejected: 1200, approved: 3300, disbursed: 12.5 },
  { name: 'Pune', state: 'Maharashtra', apps: 3800, rejected: 800, approved: 3000, disbursed: 15.2 },
  { name: 'Bastar', state: 'Chhattisgarh', apps: 2200, rejected: 950, approved: 1250, disbursed: 4.8 },
  { name: 'Madurai', state: 'Tamil Nadu', apps: 3100, rejected: 400, approved: 2700, disbursed: 9.1 },
  { name: 'Patna', state: 'Bihar', apps: 5200, rejected: 2100, approved: 3100, disbursed: 11.4 },
  { name: 'Jaipur', state: 'Rajasthan', apps: 4100, rejected: 1100, approved: 3000, disbursed: 10.2 },
  { name: 'Siliguri', state: 'West Bengal', apps: 2800, rejected: 600, approved: 2200, disbursed: 7.5 },
  { name: 'Dantewada', state: 'Chhattisgarh', apps: 1200, rejected: 400, approved: 800, disbursed: 2.1 }
];

export const MOCK_ANALYTICS = {
  totalUsers: 45820,
  activeApplications: 12401,
  approvalRate: 72.8,
  funnel: [
    { name: 'Entry', value: 100 },
    { name: 'Profile', value: 82 },
    { name: 'Eligibility', value: 65 },
    { name: 'Submission', value: 48 },
    { name: 'Approval', value: 35 }
  ],
  rejectionReasons: [
    { name: 'Document Clarity', value: 42 },
    { name: 'Income Threshold', value: 28 },
    { name: 'Duplicate UID', value: 18 },
    { name: 'Age Criteria', value: 12 }
  ]
};
