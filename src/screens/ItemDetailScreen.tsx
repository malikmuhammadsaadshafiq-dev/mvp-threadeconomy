import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInUp } from 'react-native-reanimated';
import GlassCard from '../components/GlassCard';
import { ClothingItem } from '../types';
import { getItems, deleteItem } from '../utils/storage';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { format } from 'date-fns';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RoutePropType = RouteProp<RootStackParamList, 'ItemDetail'>;

export default function ItemDetailScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RoutePropType>();
  const { itemId } = route.params;
  
  const [item, setItem] = useState<ClothingItem | null>(null);
  const [loading, setLoading] = useState(true);

  const loadItem = useCallback(async () => {
    try {
      const items = await getItems();
      const found = items.find((i) => i.id === itemId);
      if (found) {
        setItem(found);
      } else {
        Alert.alert('Error', 'Item not found');
        navigation.goBack();
      }
    } catch (error) {
      console.error('Error loading item:', error);
    } finally {
      setLoading(false);
    }
  }, [itemId]);

  useFocusEffect(
    useCallback(() => {
      loadItem();
    }, [loadItem])
  );

  const handleDelete = () => {
    Alert.alert(
      'Delete Item',
      'Are you sure you want to delete this item? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteItem(itemId);
              navigation.goBack();
            } catch (error) {
              Alert.alert('Error', 'Failed to delete item');
            }
          },
        },
      ]
    );
  };

  if (loading || !item) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#8b5cf6" />
      </View>
    );
  }

  const costPerWear = item.wearCount > 0 ? item.purchasePrice / item.wearCount : item.purchasePrice;
  const depreciation = item.wearCount > 0 ? ((item.purchasePrice - costPerWear) / item.purchasePrice) * 100 : 0;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>Item Details</Text>
        <TouchableOpacity onPress={handleDelete}>
          <Ionicons name="trash-outline" size={24} color="#ef4444" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInUp}>
          {item.photoUri ? (
            <Image source={{ uri: item.photoUri }} style={styles.image} />
          ) : (
            <View style={styles.placeholderImage}>
              <Ionicons name="shirt" size={60} color="rgba(255,255,255,0.3)" />
            </View>
          )}
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(100)}>
          <Text style={styles.itemName}>{item.name}</Text>
          <Text style={styles.itemCategory}>{item.category}</Text>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(150)}>
          <View style={styles.statsGrid}>
            <GlassCard style={styles.statCard}>
              <Text style={styles.statValue}>${item.purchasePrice}</Text>
              <Text style={styles.statLabel}>Purchase Price</Text>
            </GlassCard>
            <GlassCard style={styles.statCard}>
              <Text style={styles.statValue}>{item.wearCount}</Text>
              <Text style={styles.statLabel}>Total Wears</Text>
            </GlassCard>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(200)}>
          <GlassCard style={styles.metricsCard}>
            <View style={styles.metricRow}>
              <Text style={styles.metricLabel}>Cost Per Wear</Text>
              <Text style={styles.metricValue}>${costPerWear.toFixed(2)}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.metricRow}>
              <Text style={styles.metricLabel}>Depreciation</Text>
              <Text style={styles.metricValue}>{depreciation.toFixed(1)}%</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.metricRow}>
              <Text style={styles.metricLabel}>Purchase Date</Text>
              <Text style={styles.metricValue}>
                {format(new Date(item.purchaseDate), 'MMM d, yyyy')}
              </Text>
            </View>
          </GlassCard>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(250)}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          {item.wears.length === 0 ? (
            <GlassCard>
              <Text style={styles.emptyText}>No wears logged yet</Text>
            </GlassCard>
          ) : (
            item.wears.slice(-5).reverse().map((wear, index) => (
              <GlassCard key={wear.id} style={styles.wearCard}>
                <View style={styles.wearRow}>
                  <Ionicons name="calendar-outline" size={20} color="#8b5cf6" />
                  <Text style={styles.wearDate}>
                    {format(new Date(wear.date), 'MMMM d, yyyy')}
                  </Text>
                </View>
              </GlassCard>
            ))
          )}
        </Animated.View>

        <View style={{ height: 40 }} />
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    fontFamily: 'Inter_600SemiBold',
  },
  image: {
    width: '100%',
    height: 300,
    borderRadius: 16,
    marginBottom: 24,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  placeholderImage: {
    width: '100%',
    height: 300,
    borderRadius: 16,
    marginBottom: 24,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemName: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    fontFamily: 'Inter_700Bold',
  },
  itemCategory: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.6)',
    marginTop: 4,
    marginBottom: 24,
    fontFamily: 'Inter_400Regular',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 20,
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
  metricsCard: {
    marginBottom: 24,
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  metricLabel: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    fontFamily: 'Inter_400Regular',
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    fontFamily: 'Inter_600SemiBold',
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 12,
    fontFamily: 'Inter_600SemiBold',
  },
  emptyText: {
    color: 'rgba(255,255,255,0.5)',
    textAlign: 'center',
    paddingVertical: 20,
    fontFamily: 'Inter_400Regular',
  },
  wearCard: {
    marginBottom: 8,
  },
  wearRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  wearDate: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
  },
});