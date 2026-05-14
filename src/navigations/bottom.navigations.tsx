import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Screen } from 'react-native-screens';
import { HomePage } from '../pages/home';
import { View } from 'react-native';
import { Goals } from '../pages/goals';
import { Icons } from '../components/Icons';
import { Timer } from '../pages/timer';
import CustomTabBar from '../components/custom_tab';

const bottomTab = createBottomTabNavigator();

export const Navigations = () => {
  return (
    <bottomTab.Navigator
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: 'blue',
        tabBarInactiveTintColor: 'gray',

      })}
    >
      <bottomTab.Screen component={Goals} name="Goals" />
      <bottomTab.Screen component={HomePage} name="Home" />
      <bottomTab.Screen component={Timer} name="Author" />
    </bottomTab.Navigator>
  );
};
