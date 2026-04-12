import Ionicons from '@expo/vector-icons/Ionicons';

export type OnboardingSlide = {
	title: string;
	description: string;
	iconName: keyof typeof Ionicons.glyphMap;
};

export const ONBOARDING_SLIDES: OnboardingSlide[] = [
	{
		title: 'Track Your Rides',
		description: 'Capture distance, speed, and elevation so each session becomes measurable.',
		iconName: 'bicycle-outline',
	},
	{
		title: 'Discover Routes',
		description: 'Find popular routes from local cyclists and explore your next challenge.',
		iconName: 'map-outline',
	},
	{
		title: 'Join the Community',
		description: 'Connect with other riders, share progress, and stay motivated every ride.',
		iconName: 'people-outline',
	},
	{
		title: 'Share your journey',
		description: 'Write blogs and share your cycling stories. Connect with a community of riders who share your passion.',
		iconName: 'share-social-outline',
	},
];
