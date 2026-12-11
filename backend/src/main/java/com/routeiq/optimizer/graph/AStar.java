package com.routeiq.optimizer.graph;

import java.util.Arrays;

/**
 * A* search. With an admissible heuristic (for example haversine distance when edge weights
 * are kilometres) it returns the same shortest distance as Dijkstra but usually explores fewer nodes.
 */
public final class AStar {

    private AStar() {
    }

    public static PathResult shortestPath(Graph graph, int source, int target, Heuristic heuristic) {
        int n = graph.nodeCount();
        double[] g = new double[n];
        int[] previous = new int[n];
        boolean[] closed = new boolean[n];
        Arrays.fill(g, Double.POSITIVE_INFINITY);
        Arrays.fill(previous, -1);

        MinHeap open = new MinHeap();
        g[source] = 0;
        open.push(source, heuristic.estimate(source, target));
        int explored = 0;

        while (!open.isEmpty()) {
            int u = open.pop();
            if (closed[u]) continue;
            closed[u] = true;
            explored++;
            if (u == target) break;

            for (Edge e : graph.neighbours(u)) {
                double candidate = g[u] + e.weight();
                if (candidate < g[e.to()]) {
                    g[e.to()] = candidate;
                    previous[e.to()] = u;
                    open.push(e.to(), candidate + heuristic.estimate(e.to(), target));
                }
            }
        }

        return new PathResult(g[target], Dijkstra.buildPath(previous, source, target, g[target]), explored);
    }
}
