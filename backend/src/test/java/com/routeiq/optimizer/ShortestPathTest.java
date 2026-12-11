package com.routeiq.optimizer;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.routeiq.optimizer.graph.AStar;
import com.routeiq.optimizer.graph.Dijkstra;
import com.routeiq.optimizer.graph.Graph;
import com.routeiq.optimizer.graph.PathResult;
import java.util.List;
import org.junit.jupiter.api.Test;

class ShortestPathTest {

    /*
     *   0 --4-- 1 --1-- 3
     *   |       |       |
     *   1       2       5
     *   |       |       |
     *   2 --8---+       4 (isolated from 0 except via 3)
     */
    private Graph sample() {
        Graph g = new Graph(5);
        g.addUndirectedEdge(0, 1, 4);
        g.addUndirectedEdge(0, 2, 1);
        g.addUndirectedEdge(2, 1, 2);
        g.addUndirectedEdge(1, 3, 1);
        g.addUndirectedEdge(3, 4, 5);
        return g;
    }

    @Test
    void dijkstraFindsShortestPath() {
        PathResult r = Dijkstra.shortestPath(sample(), 0, 3);
        assertEquals(4.0, r.distance(), 1e-9);          // 0 -> 2 -> 1 -> 3 = 1 + 2 + 1
        assertEquals(List.of(0, 2, 1, 3), r.path());
    }

    @Test
    void aStarWithZeroHeuristicMatchesDijkstra() {
        Graph g = sample();
        PathResult d = Dijkstra.shortestPath(g, 0, 4);
        PathResult a = AStar.shortestPath(g, 0, 4, (node, target) -> 0.0);
        assertEquals(d.distance(), a.distance(), 1e-9);
        assertEquals(d.path(), a.path());
    }

    @Test
    void unreachableTargetIsReported() {
        Graph g = new Graph(3);
        g.addUndirectedEdge(0, 1, 1);
        PathResult r = Dijkstra.shortestPath(g, 0, 2);
        assertFalse(r.found());
        assertTrue(r.path().isEmpty());
    }
}
