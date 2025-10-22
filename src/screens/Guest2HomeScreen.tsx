import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../App';

type Guest2HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Guest2Home'>;

interface Props {
  navigation: Guest2HomeScreenNavigationProp;
  route: any;
}

const Guest2HomeScreen: React.FC<Props> = ({ navigation, route }) => {
  // Get user info from route params (if passed from login/signup)
  const userEmail = route.params?.email || 'Guest 2';
  const userName = route.params?.firstName || 'Guest 2';

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Guest 2 Dashboard</Text>
        <Text style={styles.welcome}>Welcome, {userName}! 👋</Text>
        {userEmail !== 'Guest 2' && (
          <Text style={styles.userEmail}>{userEmail}</Text>
        )}
      </View>

      {/* Welcome Card */}
      <View style={styles.welcomeCard}>
        <Text style={styles.welcomeCardTitle}>Explore Our Menu</Text>
        <Text style={styles.welcomeCardText}>
          Browse through our delicious selection of dishes, filter by course, 
          and discover your next favorite meal with Guest 2 access.
        </Text>
      </View>

      {/* Quick Actions */}
      <View style={styles.actionsContainer}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation.navigate('GuestMenu')}
        >
          <View style={[styles.actionIcon, { backgroundColor: '#34C759' }]}>
            <Text style={styles.actionIconText}>📖</Text>
          </View>
          <View style={styles.actionContent}>
            <Text style={styles.actionTitle}>View Full Menu</Text>
            <Text style={styles.actionDescription}>
              Browse all available menu items
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation.navigate('GuestMenu')}
        >
          <View style={[styles.actionIcon, { backgroundColor: '#007AFF' }]}>
            <Text style={styles.actionIconText}>🍽️</Text>
          </View>
          <View style={styles.actionContent}>
            <Text style={styles.actionTitle}>Filter by Course</Text>
            <Text style={styles.actionDescription}>
              View starters, mains, or desserts
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation.navigate('GuestMenu')}
        >
          <View style={[styles.actionIcon, { backgroundColor: '#FF9500' }]}>
            <Text style={styles.actionIconText}>👀</Text>
          </View>
          <View style={styles.actionContent}>
            <Text style={styles.actionTitle}>Featured Items</Text>
            <Text style={styles.actionDescription}>
              Check out today's specials
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Features */}
      <View style={styles.featuresContainer}>
        <Text style={styles.sectionTitle}>Features</Text>
        <View style={styles.featuresGrid}>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>🔍</Text>
            <Text style={styles.featureText}>Basic Filtering</Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>💰</Text>
            <Text style={styles.featureText}>Price Display</Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>📱</Text>
            <Text style={styles.featureText}>Mobile Friendly</Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>🍕</Text>
            <Text style={styles.featureText}>All Courses</Text>
          </View>
        </View>
      </View>

      {/* Logout Button */}
      <TouchableOpacity
        style={styles.logoutButton}
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.logoutButtonText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  welcome: {
    fontSize: 18,
    color: '#34C759',
    marginTop: 5,
    fontWeight: '600',
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  welcomeCard: {
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 16,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  welcomeCardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  welcomeCardText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  actionsContainer: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  actionCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  actionIconText: {
    fontSize: 20,
  },
  actionContent: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  actionDescription: {
    fontSize: 14,
    color: '#666',
  },
  featuresContainer: {
    marginBottom: 25,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  featureItem: {
    backgroundColor: 'white',
    width: '48%',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  featureIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  featureText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  logoutButton: {
    backgroundColor: '#8E8E93',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  logoutButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default Guest2HomeScreen;