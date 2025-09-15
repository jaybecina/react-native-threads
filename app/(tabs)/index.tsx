import axios from "axios";
import React, { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, View } from "react-native";
import { Card, List, Text } from "react-native-paper";
import { Post } from "../../types/post";

export default function HomeScreen() {
  const [data, setData] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const PAGE_SIZE = 10;

  const fetchPosts = useCallback(async (pageNum: number) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get<Post[]>(
        "https://jsonplaceholder.typicode.com/posts",
        { params: { _limit: PAGE_SIZE, _start: (pageNum - 1) * PAGE_SIZE } }
      );
      if (response.data.length < PAGE_SIZE) {
        setHasMore(false);
      }
      if (pageNum === 1) {
        setData(response.data);
      } else {
        setData((prev) => [...prev, ...response.data]);
      }
    } catch (e: any) {
      setError(e.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts(1);
  }, [fetchPosts]);

  const handleLoadMore = () => {
    if (!loading && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchPosts(nextPage);
    }
  };

  const renderItem = ({ item }: { item: Post }) => (
    <Card style={styles.card}>
      <List.Item
        title={item.title}
        description={item.body}
        left={(props) => <List.Icon {...props} icon="note-outline" />}
      />
    </Card>
  );

  if (loading && data.length === 0) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Text style={styles.error}>Error: {error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loading && data.length > 0 ? <ActivityIndicator /> : null
        }
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={true}
      />
      <Text style={styles.footerText}>Showing {data.length} of 100</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  list: {
    padding: 16,
  },
  card: {
    marginBottom: 16,
    borderRadius: 8,
    overflow: "hidden",
  },
  error: {
    color: "red",
    textAlign: "center",
    padding: 16,
  },
  footerText: {
    textAlign: "center",
    color: "#888",
    marginTop: 12,
    marginBottom: 8,
    fontSize: 14,
  },
});
