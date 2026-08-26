// resident.jsx (redesigned - Traffic & Route Planning Landing Page)
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Animated,
  Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import { residentStyles, TEAL, MUTED } from '../../styles/resident';

function Resident() {
  const { width } = Dimensions.get('window');
  const [selectedRoad, setSelectedRoad] = useState('All Roads');
  const [currentPlanIndex, setCurrentPlanIndex] = useState(0);

  // Animation values
  const fadeAnim = useState(new Animated.Value(0))[0];
  const slideAnim = useState(new Animated.Value(30))[0];

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // Traffic volume data for chart
  const trafficData = [
    { label: '10', value: 15 },
    { label: '15', value: 28 },
    { label: '20', value: 35 },
    { label: '25', value: 42 },
    { label: '30', value: 38 },
    { label: '40', value: 25 },
    { label: '50', value: 18 },
  ];

  const maxValue = Math.max(...trafficData.map(d => d.value));

  // Road selection options
  const roadOptions = ['All Roads', 'Susano Road', 'Del Rey', 'Don Alejandro Street'];

  // Route plan data
  const routePlans = [
    {
      id: 1,
      mainRoad: 'Susano Road',
      affectedRoads: [
        'Susano Road',
        'Don Alejandro Street',
        'Santo Niño Street',
        'Doña Azucena Street',
        'Asuncion Street'
      ],
      distance: '78.61 km',
      delay: '+15-20 min',
      alternateRoute: 'Via MacArthur Highway',
      alternateDelay: '+5-10 min',
    },
    {
      id: 2,
      mainRoad: 'Bonifacio Avenue',
      affectedRoads: [
        'Bonifacio Avenue',
        'J.P. Rizal Street',
        'M.H. Del Pilar Street',
        'Luna Street',
        'Mabini Street'
      ],
      distance: '45.32 km',
      delay: '+25-30 min',
      alternateRoute: 'Via C-5 Road',
      alternateDelay: '+10-15 min',
    },
  ];

  // Recent activity log
  const recentActivities = [
    { id: 1, text: 'Route Plan #1 updated - Susano Road', time: '2 hours ago' },
    { id: 2, text: 'Traffic volume increased on Don Alejandro', time: '4 hours ago' },
    { id: 3, text: 'New alternate route suggested for Del Rey', time: '6 hours ago' },
    { id: 4, text: 'Road closure reported on Santo Niño Street', time: '8 hours ago' },
  ];

  const renderTrafficChart = () => {
    return (
      <View style={residentStyles.chartContainer}>
        {trafficData.map((item, index) => {
          const barHeight = (item.value / maxValue) * 120;
          return (
            <View key={index} style={residentStyles.chartBarContainer}>
              <View 
                style={[
                  residentStyles.chartBar,
                  { 
                    height: barHeight,
                    backgroundColor: selectedRoad === 'All Roads' ? TEAL : '#10B981',
                    opacity: 0.7 + (item.value / maxValue) * 0.3,
                  }
                ]} 
              />
              <Text style={residentStyles.chartLabel}>{item.label}</Text>
            </View>
          );
        })}
      </View>
    );
  };

  const handlePlanNavigation = (direction) => {
    if (direction === 'prev' && currentPlanIndex > 0) {
      setCurrentPlanIndex(currentPlanIndex - 1);
    } else if (direction === 'next' && currentPlanIndex < routePlans.length - 1) {
      setCurrentPlanIndex(currentPlanIndex + 1);
    }
  };

  const currentPlan = routePlans[currentPlanIndex];

  return (
    <SafeAreaView style={residentStyles.container}>
      <Animated.ScrollView 
        contentContainerStyle={residentStyles.scrollContent}
        showsVerticalScrollIndicator={false}
        style={{
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        }}
      >
        {/* Back Button */}
        <TouchableOpacity
          style={residentStyles.backButton}
          onPress={() => router.push('/')}
          activeOpacity={0.8}
        >
          <Text style={residentStyles.backButtonText}>← Back to Login</Text>
        </TouchableOpacity>

        {/* Traffic Volume Chart Section */}
        <View style={residentStyles.chartSection}>
          <Text style={residentStyles.sectionTitle}>Traffic Volume Overtime</Text>
          <Text style={residentStyles.chartSubtitle}>Vehicles per minute</Text>
          
          {/* Road Filter */}
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={residentStyles.roadFilterContainer}
          >
            {roadOptions.map((road) => (
              <TouchableOpacity
                key={road}
                style={[
                  residentStyles.roadFilterChip,
                  selectedRoad === road && residentStyles.roadFilterChipActive
                ]}
                onPress={() => setSelectedRoad(road)}
              >
                <Text style={[
                  residentStyles.roadFilterText,
                  selectedRoad === road && residentStyles.roadFilterTextActive
                ]}>
                  {road}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Chart */}
          {renderTrafficChart()}
          
          {/* Chart Legend */}
          <View style={residentStyles.chartLegend}>
            <Text style={residentStyles.chartLegendText}>Vehicles/Minute</Text>
          </View>
        </View>

        {/* Route Plan Section */}
        <View style={residentStyles.routePlanSection}>
          <View style={residentStyles.sectionHeader}>
            <Text style={residentStyles.sectionTitle}>Route Plan</Text>
            <View style={residentStyles.planCounter}>
              <Text style={residentStyles.planCounterText}>
                {currentPlanIndex + 1} / {routePlans.length}
              </Text>
            </View>
          </View>

          <View style={residentStyles.routePlanCard}>
            {/* Main Road */}
            <View style={residentStyles.routeMainRoad}>
              <Text style={residentStyles.routeMainRoadText}>{currentPlan.mainRoad}</Text>
              <View style={residentStyles.routeMainRoadBadge}>
                <Text style={residentStyles.routeMainRoadBadgeText}>Main Route</Text>
              </View>
            </View>

            {/* Affected Roads */}
            <View style={residentStyles.affectedRoadsContainer}>
              <Text style={residentStyles.affectedRoadsTitle}>Roads Affected</Text>
              {currentPlan.affectedRoads.map((road, index) => (
                <View key={index} style={residentStyles.affectedRoadItem}>
                  <Text style={residentStyles.affectedRoadBullet}>•</Text>
                  <Text style={residentStyles.affectedRoadText}>{road}</Text>
                </View>
              ))}
            </View>

            {/* Route Details */}
            <View style={residentStyles.routeDetailsContainer}>
              <View style={residentStyles.routeDetailItem}>
                <Text style={residentStyles.routeDetailLabel}>Distance</Text>
                <Text style={residentStyles.routeDetailValue}>{currentPlan.distance}</Text>
              </View>
              <View style={residentStyles.routeDetailItem}>
                <Text style={residentStyles.routeDetailLabel}>Current Delay</Text>
                <Text style={[residentStyles.routeDetailValue, residentStyles.routeDetailWarning]}>
                  {currentPlan.delay}
                </Text>
              </View>
            </View>

            {/* Alternate Route */}
            <View style={residentStyles.alternateRouteContainer}>
              <View style={residentStyles.alternateRouteHeader}>
                <Text style={residentStyles.alternateRouteIcon}>🔄</Text>
                <Text style={residentStyles.alternateRouteTitle}>Alternate Route</Text>
              </View>
              <Text style={residentStyles.alternateRouteName}>{currentPlan.alternateRoute}</Text>
              <View style={residentStyles.alternateRouteDelay}>
                <Text style={residentStyles.alternateRouteDelayLabel}>Delay on alternate:</Text>
                <Text style={residentStyles.alternateRouteDelayValue}>{currentPlan.alternateDelay}</Text>
              </View>
            </View>

            {/* Map Placeholder */}
            <View style={residentStyles.mapPlaceholder}>
              <Text style={residentStyles.mapPlaceholderText}>🗺️</Text>
              <Text style={residentStyles.mapPlaceholderSubtext}>
                Leaflet © OpenStreetMap contributors
              </Text>
            </View>

            {/* Navigation Controls */}
            <View style={residentStyles.planNavigation}>
              <TouchableOpacity 
                style={[
                  residentStyles.planNavButton,
                  currentPlanIndex === 0 && residentStyles.planNavButtonDisabled
                ]}
                onPress={() => handlePlanNavigation('prev')}
                disabled={currentPlanIndex === 0}
              >
                <Text style={residentStyles.planNavButtonText}>◀ Previous Plan</Text>
              </TouchableOpacity>
              <View style={residentStyles.planNavDivider} />
              <TouchableOpacity 
                style={[
                  residentStyles.planNavButton,
                  currentPlanIndex === routePlans.length - 1 && residentStyles.planNavButtonDisabled
                ]}
                onPress={() => handlePlanNavigation('next')}
                disabled={currentPlanIndex === routePlans.length - 1}
              >
                <Text style={residentStyles.planNavButtonText}>Next Plan ▶</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Recent Activity Log */}
        <View style={residentStyles.activityContainer}>
          <Text style={residentStyles.sectionTitle}>Recent Activity Log</Text>
          <View style={residentStyles.activityList}>
            {recentActivities.map((activity, index) => (
              <View 
                key={activity.id}
                style={[
                  residentStyles.activityItem,
                  index === recentActivities.length - 1 && residentStyles.activityItemLast
                ]}
              >
                <View style={residentStyles.activityIconContainer}>
                  <Text style={residentStyles.activityIcon}>📋</Text>
                </View>
                <View style={residentStyles.activityTextContainer}>
                  <Text style={residentStyles.activityText}>{activity.text}</Text>
                  <Text style={residentStyles.activityTime}>{activity.time}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Logout Button */}
        <TouchableOpacity
          style={residentStyles.logoutButton}
          activeOpacity={0.7}
          onPress={() => {
            console.log('Logout pressed');
          }}
        >
          <Text style={residentStyles.logoutButtonText}>Log Out</Text>
        </TouchableOpacity>
      </Animated.ScrollView>
    </SafeAreaView>
  );
}

export default Resident;