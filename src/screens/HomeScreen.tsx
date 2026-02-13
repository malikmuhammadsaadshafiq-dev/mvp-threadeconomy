import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Image,
  RefreshControl,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInUp } from 'react-native-reanimated';
import GlassCard from '../components/GlassCard';
import { ClothingItem, WardrobeStats } from '../types';
import { getItems } from '../utils/storage';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [items, setItems] = useState<ClothingItem[]>([]);
  const [stats, setStats] = useState<WardrobeStats>({
    totalItems: 0,
    totalValue: 0,
    averageCostPerWear: 0,
    itemsWornThisMonth: 0,
    utilizationRate: 0,
  });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const calculateStats = (data: ClothingItem[]): WardrobeStats => {
    const totalItems = data.length;
    const totalValue = data.reduce((sum, item) => sum + item.purchasePrice, 0);
    const totalWears = data.reduce((sum, item) => sum + item.wearCount, 0);
    const averageCostPerWear = totalWears > 0 ? totalValue / totalWears : totalValue;
    
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    
    const itemsWornThisMonth = data.filter(item => 
      item.wears.some(wear => new Date(wear.date) >= thirtyDaysAgo)
    ).length;
    
    const utilizationRate = totalItems > 0 ? (itemsWornThisMonth / totalItems) * 100 : 0;

    return {
      totalItems,
      totalValue,
      averageCostPerWear,
      itemsWornThisMonth,
      utilizationRate,
    };
  };

  const loadData = async () => {
    try {
      const data = await getItems();
      setItems(data);
      setStats(calculateStats(data));
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  const renderItem = ({ item, index }: { item: ClothingItem; index: number }) => (
    <Animated.View entering={FadeInUp.delay(index * 100)}>
      <TouchableOpacity
        onPress={() => navigation.navigate('ItemDetail', { itemId: item.id })}
      >
        <GlassCard style={styles.itemCard}>
          <View style={styles.itemRow}>
            {item.photoUri ? (
              <Image source={{ uri: item.photoUri }} style={styles.itemImage} />
            ) : (
              <View style={styles.placeholderImage}>
                <Ionicons name="shirt-outline" size={24} color="rgba(255,255,255,0.5)" />
              </View>
            )}
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemCategory}>{item.category}</Text>
              <Text style={styles.itemPrice}>${item.purchasePrice}</Text>
            </View>
            <View style={styles.statsColumn}>
              <Text style={styles.wearCount}>{item.wearCount}</Text>
              <Text style={styles.wearLabel}>wears</Text>
              <Text style={styles.costPerWear}>
                ${(item.purchasePrice / (item.wearCount || 1)).toFixed(2)}/wear
              </Text>
            </View>
          </View>
        </GlassCard>
      </TouchableOpacity>
    </Animated.View>
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff" />
        }
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>ThreadEconomy</Text>
          <Text style={styles.subtitle}>Wardrobe Analytics</Text>
        </View>

        <View style={styles.statsGrid}>
          <Animated.View entering={FadeInUp} style={styles.statsRow}>
            <GlassCard style={styles.statCard}>
              <Text style={styles.statValue}>{stats.totalItems}</Text>
              <Text style={styles.statLabel}>Total Items</Text>
            </GlassCard>
            <GlassCard style={styles.statCard}>
              <Text style={styles.statValue}>${stats.totalValue.toFixed(0)}</Text>
              <Text style={styles.statLabel}>Total Value</Text>
            </GlassCard>
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(100)} style={styles.statsRow}>
            <GlassCard style={styles.statCard}>
              <Text style={styles.statValue}>${stats.averageCostPerWear.toFixed(2)}</Text>
              <Text style={styles.statLabel}>Avg Cost/Wear</Text>
            </GlassCard>
            <GlassCard style={styles.statCard}>
              <Text style={styles.statValue}>{stats.utilizationRate.toFixed(0)}%</Text>
              <Text style={styles.statLabel}>Utilization</Text>
            </GlassCard>
          </Animated.View>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity onPress={() => navigation.navigate('AddItem')}>
            <LinearGradient
              colors={['#8b5cf6', '#d946ef']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.actionButton}
            >
              <Ionicons name="add" size={24} color="#fff" />
              <Text style={styles.actionButtonText}>Add Item</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('WearEvent')}>
            <LinearGradient
              colors={['#06b6d4', '#3b82f6']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.actionButton}
            >
              <Ionicons name="calendar" size={24} color="#fff" />
              <Text style={styles.actionButtonText}>Log Wear</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Your Wardrobe</Text>

        <FlatList
          data={items}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          contentContainerStyle={styles.list}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 60,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#fff',
    fontFamily: 'Inter_700Bold',
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.6)',
    marginTop: 4,
    fontFamily: 'Inter_400Regular',
  },
  statsGrid: {
    marginBottom: 24,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  statCard: {
    flex: 1,
    minHeight: 80,
    justifyContent: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    fontFamily: 'Inter_700Bold',
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.6)',
    marginTop: 4,
    fontFamily: 'Inter_400Regular',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
    shadowColor: '#8b5cf6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'Inter_600SemiBold',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 16,
    fontFamily: 'Inter_600SemiBold',
  },
  list: {
    paddingBottom: 100,
  },
  itemCard: {
    marginBottom: 12,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  placeholderImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemInfo: {
    flex: 1,
    marginLeft: 12,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    fontFamily: 'Inter_600SemiBold',
  },
  itemCategory: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.6)',
    marginTop: 2,
    fontFamily: 'Inter_400Regular',
  },
  itemPrice: {
    fontSize: 14,
    color: '#8b5cf6',
    marginTop: 4,
    fontFamily: 'Inter_600SemiBold',
  },
  statsColumn: {
    alignItems: 'flex-end',
  },
  wearCount: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    fontFamily: 'Inter_700Bold',
  },
  wearLabel: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.5)',
    fontFamily: 'Inter_400Regular',
  },
  costPerWear: {
    fontSize: 12,
    color: '#06b6d4',
    marginTop: 4,
    fontFamily: 'Inter_600SemiBold',
  },
  loadingText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 100,
    fontFamily: 'Inter_400Regular',
  },
});