package com.routeiq.optimizer.graph;

import java.util.List;

/**
 * Result of a shortest-path search.
 * If no path exists, distance is infinity and path is empty.
 * nodesExplored lets you compare Dijkstra and A* in your benchmark.
 */
public record PathResult(double distance, List<Integer> path, int nodesExplored) {

    public boolean found() {
        return !Double.isInfinite(distance);
    }
}
