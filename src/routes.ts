export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/products', label: 'Products', pageFile: 'ProductsPage' },
  { path: '/products/cleanout-operator-kit', label: 'Cleanout Operator Kit', pageFile: 'ProductsCleanoutOperatorKitPage' },
  { path: '/products/guides/autopilot-posting-setup', label: 'Autopilot Posting Setup', pageFile: 'ProductsGuidesAutopilotPostingSetupPage' },
  { path: '/products/guides/before-and-after-photos', label: 'Before and After Photos That Sell the Job', pageFile: 'ProductsGuidesBeforeAndAfterPhotosPage' },
  { path: '/products/guides/get-chatgpt-to-recommend-your-business', label: 'Get ChatGPT to Recommend Your Business', pageFile: 'ProductsGuidesGetChatgptToRecommendYourBusinessPage' },
  { path: '/products/guides/google-business-profile', label: 'Google Business Profile That Actually Gets Calls', pageFile: 'ProductsGuidesGoogleBusinessProfilePage' },
  { path: '/products/guides/never-miss-a-customer-again', label: 'Never Miss a Customer Again', pageFile: 'ProductsGuidesNeverMissACustomerAgainPage' },
  { path: '/products/guides/quote-from-photos', label: 'Quote From Photos', pageFile: 'ProductsGuidesQuoteFromPhotosPage' },
  { path: '/products/guides/reviews-on-autopilot', label: 'Reviews on Autopilot', pageFile: 'ProductsGuidesReviewsOnAutopilotPage' },
  { path: '/products/guides/scam-proof-your-phone', label: 'Scam-Proof Your Phone and Accounts', pageFile: 'ProductsGuidesScamProofYourPhonePage' },
  { path: '/products/guides/understand-any-official-letter', label: 'Understand Any Official Letter With AI', pageFile: 'ProductsGuidesUnderstandAnyOfficialLetterPage' },
  { path: '/products/guides/your-booking-page-and-price-list', label: 'Your Booking Page and Price List', pageFile: 'ProductsGuidesYourBookingPageAndPriceListPage' },
  { path: '/products/prompt-pack', label: 'Real-Job AI Prompts', pageFile: 'ProductsPromptPackPage' },
  { path: '/products/property-manager-turnover-system', label: 'Property Manager Turnover System', pageFile: 'ProductsPropertyManagerTurnoverSystemPage' },
  { path: '/products/sop-pricing-kit', label: 'Cleaning Business SOP & Pricing Kit', pageFile: 'ProductsSopPricingKitPage' },
  { path: '/products/stage-the-empty', label: 'Stage the Empty: AI Virtual Staging System', pageFile: 'ProductsStageTheEmptyPage' },
  { path: '/products/str-turnover-client-system', label: 'STR Turnover Client System', pageFile: 'ProductsStrTurnoverClientSystemPage' },
  { path: '/prompt-pack', label: 'Real-Job AI Prompts', pageFile: 'PromptPackPage' },
  { path: '/black-friday-stack', label: 'Black Friday Stack', pageFile: 'BlackFridayStackPage' },

  // Core Services
  { path: '/social-media-marketing', label: 'Social Media Marketing', pageFile: 'SocialMediaMarketingPage' },
  { path: '/cold-calling', label: 'Cold Calling', pageFile: 'ColdCallingPage' },
  { path: '/seo', label: 'SEO', pageFile: 'SeoPage' },
  { path: '/website-development', label: 'Website Development', pageFile: 'WebsiteDevelopmentPage' },
  { path: '/ai-implementation', label: 'AI Implementation', pageFile: 'AiImplementationPage' },
  { path: '/virtual-professionals', label: 'Virtual Professionals', pageFile: 'VirtualProfessionalsPage' },

  // Supporting Services
  { path: '/google-business-profile-management', label: 'Google Business Profile Management', pageFile: 'GoogleBusinessProfilePage' },
  { path: '/google-ads-management', label: 'Google Ads Management', pageFile: 'GoogleAdsPage' },
  { path: '/facebook-and-instagram-ads', label: 'Facebook & Instagram Ads', pageFile: 'FacebookInstagramAdsPage' },
  { path: '/email-marketing', label: 'Email Marketing', pageFile: 'EmailMarketingPage' },
  { path: '/text-message-marketing', label: 'Text Message Marketing', pageFile: 'TextMessageMarketingPage' },
  { path: '/blog-and-content-writing', label: 'Blog & Content Writing', pageFile: 'BlogContentWritingPage' },
  { path: '/online-stores', label: 'Online Stores', pageFile: 'OnlineStoresPage' },
  { path: '/landing-pages-and-funnels', label: 'Landing Pages & Funnels', pageFile: 'LandingPagesFunnelsPage' },
  { path: '/logo-and-branding', label: 'Logo & Branding', pageFile: 'LogoBrandingPage' },
  { path: '/review-management', label: 'Review Management', pageFile: 'ReviewManagementPage' },
  { path: '/booking-and-crm-setup', label: 'Booking & CRM Setup', pageFile: 'BookingCrmSetupPage' },

  // Audience Pages
  { path: '/for-contractors', label: 'For Contractors', pageFile: 'ForContractorsPage' },
  { path: '/for-property-managers', label: 'For Property Managers', pageFile: 'ForPropertyManagersPage' },
  { path: '/for-car-dealers', label: 'For Car Dealers', pageFile: 'ForCarDealersPage' },
  { path: '/for-cleaning-companies', label: 'For Cleaning Companies', pageFile: 'ForCleaningCompaniesPage' },
  { path: '/for-realtors', label: 'For Realtors', pageFile: 'ForRealtorsPage' },

  // Contact Page
  { path: '/contact', label: 'Contact', pageFile: 'ContactPage' },
];
