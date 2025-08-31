import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  FlatList,
  Platform, 
  ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Stock } from '@/components/stock';

// Mock data for demonstration purposes
const mockStocks = [
  { id: '1', ticker: 'AAPL', name: 'Apple Inc.', value: 188.23, valueChange: 1.45 },
  { id: '2', ticker: 'MSFT', name: 'Microsoft Corporation', value: 420.55, valueChange: 2.10 },
  { id: '3', ticker: 'GOOGL', name: 'Alphabet Inc.', value: 161.12, valueChange: -0.78 },
  { id: '4', ticker: 'AMZN', name: 'Amazon.com Inc.', value: 178.35, valueChange: 1.22 },
  { id: '5', ticker: 'TSLA', name: 'Tesla, Inc.', value: 242.80, valueChange: -3.15 },
  { id: '6', ticker: 'META', name: 'Meta Platforms, Inc.', value: 474.75, valueChange: 4.20 },
  { id: '7', ticker: 'NVDA', name: 'NVIDIA Corporation', value: 120.36, valueChange: 0.87 },
  { id: '8', ticker: 'BRK.A', name: 'Berkshire Hathaway Inc.', value: 592231.25, valueChange: 125.50 },
];

export default function AddStock() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [searchResults, setSearchResults] = useState(mockStocks);

  // Simulated search functionality
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSearchResults(mockStocks);
      return;
    }

    setSearching(true);

    // Simulate API call delay
    const timeoutId = setTimeout(() => {
      const filteredResults = mockStocks.filter(stock => {
        const query = searchQuery.toLowerCase();
        return (
          stock.ticker.toLowerCase().includes(query) ||
          stock.name.toLowerCase().includes(query)
        );
      });

      setSearchResults(filteredResults);
      setSearching(false);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  const handleFilterPress = () => {
    console.log('Filter pressed');
    // Implement filter functionality
  };

  const handleSortPress = () => {
    console.log('Sort pressed');
    // Implement sort functionality
  };

  const handleSelectStock = (stock) => {
    console.log('Selected stock:', stock);
    // Here you would typically add the stock to the user's portfolio
    router.back();
  };

  const renderSearchBar = () => {
    // Platform-specific search bar styling
    if (Platform.OS === 'ios') {
      return (
        <TextInput
          style={styles.iosSearchBar}
          placeholder="Search for stocks"
          value={searchQuery}
          onChangeText={setSearchQuery}
          clearButtonMode="while-editing"
          returnKeyType="search"
          autoCapitalize="none"
          autoCorrect={false}
        />
      );
    } else {
      // Android or other platforms
      return (
        <View style={styles.androidSearchBarContainer}>
          <TextInput
            style={styles.androidSearchBar}
            placeholder="Search for stocks"
            value={searchQuery}
            onChangeText={setSearchQuery}
            returnKeyType="search"
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add New Stock</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.filterSortContainer}>
        <TouchableOpacity onPress={handleFilterPress}>
          <Text style={styles.filterSortText}>Filter</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleSortPress}>
          <Text style={styles.filterSortText}>Sort</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        {renderSearchBar()}
      </View>

      <View style={styles.resultsContainer}>
        {searching ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#003366" />
          </View>
        ) : searchResults.length > 0 ? (
          <FlatList
            data={searchResults}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity onPress={() => handleSelectStock(item)}>
                <Stock
                  logo={require('../assets/images/pieGraphLogo.png')}
                  name={`${item.ticker} - ${item.name}`}
                  value={item.value}
                  valueChange={item.valueChange}
                />
              </TouchableOpacity>
            )}
            contentContainerStyle={styles.listContent}
          />
        ) : (
          <View style={styles.noResultsContainer}>
            <Text style={styles.noResultsText}>No stocks found</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 24,
    color: '#003366',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  placeholder: {
    width: 40, // Same width as back button for balanced layout
  },
  filterSortContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  filterSortText: {
    fontSize: 16,
    color: '#003366',
    fontWeight: '500',
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  iosSearchBar: {
    height: 36,
    backgroundColor: '#F0F0F0',
    borderRadius: 10,
    paddingHorizontal: 10,
    fontSize: 16,
  },
  androidSearchBarContainer: {
    height: 48,
    backgroundColor: '#F0F0F0',
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  androidSearchBar: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 16,
    fontSize: 16,
  },
  resultsContainer: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noResultsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noResultsText: {
    fontSize: 16,
    color: '#666',
  },
});
