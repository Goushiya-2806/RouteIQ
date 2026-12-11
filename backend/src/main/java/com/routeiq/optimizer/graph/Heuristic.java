package com.routeiq.optimizer.graph;

/** Estimate of the remaining distance from a node to the target. Must never overestimate. */
@FunctionalInterface
public interface Heuristic {
    double estimate(int node, int target);
}
