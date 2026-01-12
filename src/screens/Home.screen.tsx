import React from 'react';
import { ScrollView, View } from 'react-native';
import { Header } from '../pages/home/header';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Banner } from '../pages/home/banner';
import { CourseGrid } from '../pages/home/courseGrid';
import { Suggestion } from '../pages/home/suggestion';
import { Service } from '../pages/home/service';
import { News } from '../pages/home/news';
import { Update } from '../pages/home/update';
import { Membership } from '../pages/home/membership';
import { BottomTabBar } from '../pages/home/bottomTabBar';
import { Route, RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../routes/Navigator';

type HomeRouteProps = RouteProp<RootStackParamList, 'Home'>;

export default function HomeScreen() {
  const route = useRoute<HomeRouteProps>();
  const { user } = route.params;
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView stickyHeaderIndices={[0]} overScrollMode="never">
        <Header user={user} />
        <View style={{ paddingHorizontal: 15, gap: 15, paddingTop: 10 }}>
          <Banner />
          <CourseGrid />
          <Suggestion />
          <Service />
          <News />
          <Update />
          <Membership />
        </View>
      </ScrollView>
      <BottomTabBar />
    </SafeAreaView>
  );
}
