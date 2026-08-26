// resident.js (updated styles - Traffic & Route Planning)
import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const TEAL = '#3D7F7F';
export const DARK_TEAL = '#2F6666';
export const LIGHT_TEAL = '#E8F2F2';
export const TEXT = '#243535';
export const MUTED = '#718181';
export const WHITE = '#FFFFFF';
export const BACKGROUND = '#F7FAFA';
export const CARD_SHADOW = {
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.08,
  shadowRadius: 12,
  elevation: 4,
};

export const residentStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BACKGROUND,
  },
  
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
  },
  
  // Back Button
  backButton: {
    backgroundColor: TEAL,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 10,
    ...CARD_SHADOW,
    shadowColor: TEAL,
    shadowOpacity: 0.25,
    alignSelf: 'flex-start',
  },
  
  backButtonText: {
    color: WHITE,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  
  // Section Title
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: TEXT,
    letterSpacing: -0.3,
  },
  
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  
  // Traffic Chart Section
  chartSection: {
    marginBottom: 24,
    backgroundColor: WHITE,
    borderRadius: 18,
    padding: 16,
    ...CARD_SHADOW,
    borderWidth: 1,
    borderColor: 'rgba(61, 127, 127, 0.06)',
  },
  
  chartSubtitle: {
    fontSize: 14,
    color: MUTED,
    fontWeight: '500',
    marginBottom: 16,
    marginTop: 4,
  },
  
  roadFilterContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  
  roadFilterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: BACKGROUND,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E5E9E9',
  },
  
  roadFilterChipActive: {
    backgroundColor: TEAL,
    borderColor: TEAL,
  },
  
  roadFilterText: {
    fontSize: 13,
    fontWeight: '600',
    color: MUTED,
  },
  
  roadFilterTextActive: {
    color: WHITE,
  },
  
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 160,
    paddingTop: 10,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E9E9',
  },
  
  chartBarContainer: {
    alignItems: 'center',
    flex: 1,
  },
  
  chartBar: {
    width: 20,
    borderRadius: 4,
    minHeight: 4,
  },
  
  chartLabel: {
    fontSize: 11,
    color: MUTED,
    fontWeight: '600',
    marginTop: 8,
  },
  
  chartLegend: {
    alignItems: 'center',
    marginTop: 12,
  },
  
  chartLegendText: {
    fontSize: 12,
    color: MUTED,
    fontWeight: '500',
  },
  
  // Route Plan Section
  routePlanSection: {
    marginBottom: 24,
  },
  
  planCounter: {
    backgroundColor: TEAL + '15',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  
  planCounterText: {
    color: TEAL,
    fontSize: 13,
    fontWeight: '700',
  },
  
  routePlanCard: {
    backgroundColor: WHITE,
    borderRadius: 18,
    padding: 16,
    ...CARD_SHADOW,
    borderWidth: 1,
    borderColor: 'rgba(61, 127, 127, 0.06)',
  },
  
  routeMainRoad: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F4F4',
  },
  
  routeMainRoadText: {
    fontSize: 22,
    fontWeight: '800',
    color: TEXT,
  },
  
  routeMainRoadBadge: {
    backgroundColor: TEAL + '15',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  
  routeMainRoadBadgeText: {
    color: TEAL,
    fontSize: 11,
    fontWeight: '700',
  },
  
  affectedRoadsContainer: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F4F4',
  },
  
  affectedRoadsTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: TEXT,
    marginBottom: 8,
  },
  
  affectedRoadItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 3,
  },
  
  affectedRoadBullet: {
    fontSize: 16,
    color: TEAL,
    marginRight: 8,
    fontWeight: '700',
  },
  
  affectedRoadText: {
    fontSize: 14,
    color: MUTED,
  },
  
  routeDetailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F4F4',
  },
  
  routeDetailItem: {
    alignItems: 'center',
  },
  
  routeDetailLabel: {
    fontSize: 12,
    color: MUTED,
    fontWeight: '500',
    marginBottom: 4,
  },
  
  routeDetailValue: {
    fontSize: 16,
    fontWeight: '700',
    color: TEXT,
  },
  
  routeDetailWarning: {
    color: '#DC2626',
  },
  
  alternateRouteContainer: {
    backgroundColor: TEAL + '08',
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: TEAL + '20',
  },
  
  alternateRouteHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  
  alternateRouteIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  
  alternateRouteTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: TEAL,
  },
  
  alternateRouteName: {
    fontSize: 15,
    fontWeight: '600',
    color: TEXT,
    marginBottom: 4,
  },
  
  alternateRouteDelay: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  
  alternateRouteDelayLabel: {
    fontSize: 13,
    color: MUTED,
    fontWeight: '500',
    marginRight: 6,
  },
  
  alternateRouteDelayValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#10B981',
  },
  
  mapPlaceholder: {
    height: 120,
    backgroundColor: '#E8F2F2',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  
  mapPlaceholderText: {
    fontSize: 32,
  },
  
  mapPlaceholderSubtext: {
    fontSize: 11,
    color: MUTED,
    marginTop: 4,
  },
  
  planNavigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F4F4',
  },
  
  planNavButton: {
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  
  planNavButtonDisabled: {
    opacity: 0.3,
  },
  
  planNavButtonText: {
    color: TEAL,
    fontSize: 14,
    fontWeight: '700',
  },
  
  planNavDivider: {
    width: 1,
    height: 24,
    backgroundColor: '#E5E9E9',
  },
  
  // Recent Activity
  activityContainer: {
    marginBottom: 24,
  },
  
  activityList: {
    backgroundColor: WHITE,
    borderRadius: 18,
    padding: 6,
    ...CARD_SHADOW,
    borderWidth: 1,
    borderColor: 'rgba(61, 127, 127, 0.06)',
  },
  
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F4F4',
  },
  
  activityItemLast: {
    borderBottomWidth: 0,
  },
  
  activityIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: TEAL + '10',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  
  activityIcon: {
    fontSize: 16,
  },
  
  activityTextContainer: {
    flex: 1,
  },
  
  activityText: {
    fontSize: 14,
    color: TEXT,
    fontWeight: '600',
    lineHeight: 20,
  },
  
  activityTime: {
    fontSize: 12,
    color: MUTED,
    marginTop: 2,
    fontWeight: '500',
  },
  
  // Logout Button
  logoutButton: {
    backgroundColor: '#FEE2E2',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 8,
    borderWidth: 1.5,
    borderColor: '#FECACA',
    ...CARD_SHADOW,
    shadowColor: '#DC2626',
    shadowOpacity: 0.1,
  },
  
  logoutButtonText: {
    color: '#DC2626',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});