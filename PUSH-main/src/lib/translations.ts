
export const translations = {
  en: {
    homeSubtitle: 'Your partner in building a cleaner, greener city. Together, we can make a difference.',
    yourGreenRewards: 'Your Green Rewards',
    keepUpTheGreatWork: 'Keep up the great work!',
    greenPoints: 'Green Points',
    viewRewards: 'View Rewards',
    getStarted: 'Get Started',
    nav: {
      home: 'Home',
      dashboard: 'Dashboard',
      segregation: 'Segregation',
      community: 'Community',
      training: 'Training',
      workerTraining: 'Worker Training',
      greenChampions: 'Green Champions',
      findBins: 'Find Bins',
      trackTrucks: 'Track Trucks',
      reportIssue: 'Report Issue',
      rewards: 'Rewards',
      leaderboard: 'Leaderboard',
      auction: 'Auction',
      complaintInbox: 'Complaint Inbox',
    },
    quickActions: {
      title: 'Quick Actions',
      segregationGuide: {
        title: 'Segregation Guide',
        description: 'Unsure which bin to use? Our AI can help you sort your waste correctly.',
      },
      findBins: {
        title: 'Find Bins',
        description: 'Locate nearby dustbins and collection points for easy waste disposal.',
      },
      trackCollection: {
        title: 'Track Collection',
        description: 'View the live location of municipal waste collection trucks in your area.',
      },
      reportIssue: {
        title: 'Report an Issue',
        description: 'Spotted an overflowing bin? Report it directly to the authorities.',
      },
    }
  },
  hi: {
    homeSubtitle: 'एक स्वच्छ, हरित शहर बनाने में आपका साथी। मिलकर, हम एक अंतर बना सकते हैं।',
    yourGreenRewards: 'आपके ग्रीन रिवार्ड्स',
    keepUpTheGreatWork: 'बहुत अच्छा काम करते रहें!',
    greenPoints: 'ग्रीन पॉइंट्स',
    viewRewards: 'पुरस्कार देखें',
    getStarted: 'शुरू हो जाओ',
    nav: {
      home: 'होम',
      dashboard: 'डैशबोर्ड',
      segregation: ' पृथक्करण',
      community: 'समुदाय',
      training: 'प्रशिक्षण',
      workerTraining: 'कार्यकर्ता प्रशिक्षण',
      greenChampions: 'ग्रीन चैंपियंस',
      findBins: 'डिब्बे खोजें',
      trackTrucks: 'ट्रक ट्रैक करें',
      reportIssue: 'समस्या की रिपोर्ट करें',
      rewards: 'पुरस्कार',
      leaderboard: 'लीडरबोर्ड',
      auction: 'नीलामी',
      complaintInbox: 'शिकायत इनबॉक्स',
    },
    quickActions: {
      title: 'त्वरित कार्रवाइयां',
      segregationGuide: {
        title: 'पृथक्करण गाइड',
        description: 'अनिश्चित हैं कि कौन सा बिन उपयोग करें? हमारा AI आपको अपने कचरे को सही ढंग से छाँटने में मदद कर सकता है।',
      },
      findBins: {
        title: 'डिब्बे खोजें',
        description: 'आसान कचरा निपटान के लिए आस-पास के कूड़ेदान और संग्रह बिंदु खोजें।',
      },
      trackCollection: {
        title: 'संग्रह ट्रैक करें',
        description: 'अपने क्षेत्र में नगरपालिका कचरा संग्रह ट्रकों का लाइव स्थान देखें।',
      },
      reportIssue: {
        title: 'समस्या की रिपोर्ट करें',
        description: 'एक बहता हुआ बिन देखा? इसकी सूचना सीधे अधिकारियों को दें।',
      },
    }
  }
};

export type TranslationKey = keyof (typeof translations)['en'];

    