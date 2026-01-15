import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { BOTTOM_TAB_NAVIGATOR_PARAMS, Navigation, STACK_NAVIGATOR_PARAMS } from "../types/Type";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";

export const Stack = createNativeStackNavigator<STACK_NAVIGATOR_PARAMS>();
export const Tab = createBottomTabNavigator<BOTTOM_TAB_NAVIGATOR_PARAMS>();


