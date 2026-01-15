import { NativeStackNavigationProp } from "@react-navigation/native-stack";

export type Navigation = NativeStackNavigationProp<STACK_NAVIGATOR_PARAMS>;

export type STACK_NAVIGATOR_PARAMS = {
    Splash: undefined;
    BottomTab: undefined;
    FirstScreenForOnboarding: undefined;
    SecondScreenForOnboarding: undefined;
    ThirdScreenForOnboarding: undefined;
    PricingScreenForOnboarding: undefined;
    LoginScreen: undefined;
    SignupScreen: undefined;
    ForgetScreen: undefined;
}

export type BOTTOM_TAB_NAVIGATOR_PARAMS = {
    Profile: undefined;
    Discover: undefined;
    Home: undefined;
    Generate: undefined;
    History: undefined;
}
