import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context';
import { themes, colors } from '../theme';
import { RootStackParamList, MainTabParamList } from '../types';
import { SearchModal, SettingsMenu } from '../components';

// Screens
import SplashScreen from '../screens/SplashScreen';
import VideosScreen from '../screens/VideosScreen';
import BrandsScreen from '../screens/BrandsScreen';
import ShopScreen from '../screens/ShopScreen';
import ExclusivesScreen from '../screens/ExclusivesScreen';
import EventsScreen from '../screens/EventsScreen';
import LiveExperienceScreen from '../screens/LiveExperienceScreen';
import OnDemandPlayerScreen from '../screens/OnDemandPlayerScreen';
import BrandDetailScreen from '../screens/BrandDetailScreen';
import CampaignScreen from '../screens/CampaignScreen';
import CheckoutScreen from '../screens/CheckoutScreen';
import UserDashboardScreen from '../screens/UserDashboardScreen';
import EventDetailScreen from '../screens/EventDetailScreen';
import ExclusiveDetailScreen from '../screens/ExclusiveDetailScreen';
import UserProfileScreen from '../screens/UserProfileScreen';
import LoginSignUpScreen from '../screens/LoginSignUpScreen';
import SignUpScreen from '../screens/SignUpScreen';
import ActiveOrdersScreen from '../screens/ActiveOrdersScreen';
import AllOrdersScreen from '../screens/AllOrdersScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

function MainTabs() {
  const { state } = useAppContext();
  const theme = themes[state.theme];

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          switch (route.name) {
            case 'Videos':
              iconName = focused ? 'videocam' : 'videocam-outline';
              break;
            case 'Brands':
              iconName = focused ? 'star' : 'star-outline';
              break;
            case 'Shop':
              iconName = focused ? 'bag' : 'bag-outline';
              break;
            case 'Exclusives':
              iconName = focused ? 'trophy' : 'trophy-outline';
              break;
            case 'Events':
              iconName = focused ? 'calendar' : 'calendar-outline';
              break;
            default:
              iconName = 'ellipse';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.opulaGold,
        tabBarInactiveTintColor: theme.colors.text,
        tabBarStyle: {
          backgroundColor: theme.colors.navBg,
          borderTopColor: theme.colors.border,
          paddingBottom: 8,
          paddingTop: 8,
          height: 80,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Videos" component={VideosScreen} />
      <Tab.Screen name="Brands" component={BrandsScreen} />
      <Tab.Screen name="Shop" component={ShopScreen} />
      <Tab.Screen name="Exclusives" component={ExclusivesScreen} />
      <Tab.Screen name="Events" component={EventsScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { state } = useAppContext();
  const theme = themes[state.theme];

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: theme.colors.background },
          animation: 'slide_from_right',
          gestureEnabled: true,
          fullScreenGestureEnabled: true,
        }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen name="LiveExperience" component={LiveExperienceScreen} />
        <Stack.Screen name="OnDemandPlayer" component={OnDemandPlayerScreen} />
        <Stack.Screen name="BrandDetail" component={BrandDetailScreen} />
        <Stack.Screen name="Campaign" component={CampaignScreen} />
        <Stack.Screen name="Checkout" component={CheckoutScreen} />
        <Stack.Screen name="UserDashboard" component={UserDashboardScreen} />
        <Stack.Screen name="EventDetail" component={EventDetailScreen} />
        <Stack.Screen name="ExclusiveDetail" component={ExclusiveDetailScreen} />
        <Stack.Screen name="UserProfile" component={UserProfileScreen} />
        <Stack.Screen name="LoginSignUp" component={LoginSignUpScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="ActiveOrders" component={ActiveOrdersScreen} />
        <Stack.Screen name="AllOrders" component={AllOrdersScreen} />
      </Stack.Navigator>
      
      {/* Modals - rendered inside NavigationContainer so they can use navigation */}
      <SearchModal />
      <SettingsMenu />
    </NavigationContainer>
  );
}
