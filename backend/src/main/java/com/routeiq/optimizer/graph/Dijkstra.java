package com.routeiq.optimizer.graph;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

public final class Dijkstra {

    private Dijkstra() {
    }

    public static PathResult shortestPath(Graph graph, int source, int target) {
        int n = graph.nodeCount();
        double[] dist = new double[n];
        int[] previous = new int[n];
        boolean[] done = new boolean[n];
        Arrays.fill(dist, Double.POSITIVE_INFINITY);
        Arrays.fill(previous, -1);

        MinHeap heap = new MinHeap();
        dist[source] = 0;
        heap.push(source, 0);
        int explored = 0;

        while (!heap.isEmpty()) {
            int u = heap.pop();
            if (done[u]) continue;        // stale heap entry (lazy deletion)
            done[u] = true;
            explored++;
            if (u == target) break;

            for (Edge e : graph.neighbours(u)) {
                double candidate = dist[u] + e.weight();
                if (candidate < dist[e.to()]) {
                    dist[e.to()] = candidate;
                    previous[e.to()] = u;
                    heap.push(e.to(), candidate);
                }
            }
        }

        return new PathResult(dist[target], buildPath(previous, source, target, dist[target]), explored);
    }

    static List<Integer> buildPath(int[] previous, int source, int target, double distance) {
        if (Double.isInfinite(distance)) return List.of();
        List<Integer> path = new ArrayList<>();
        for (int at = target; at != -1; at = previous[at]) {
            path.add(at);
        }
        Collections.reverse(path);
        return path.get(0) == source ? path : List.of();
    }
}
