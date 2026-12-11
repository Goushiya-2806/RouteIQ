package com.routeiq.optimizer;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.routeiq.optimizer.vrp.TwoOpt;
import org.junit.jupiter.api.Test;

class TwoOptTest {

    /** Points on a line at x = 0, 1, 2, 3, 4. Depot is index 0. */
    private double[][] lineMatrix() {
        int n = 5;
        double[][] d = new double[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                d[i][j] = Math.abs(i - j);
        return d;
    }

    @Test
    void untanglesCrossingRoute() {
        double[][] d = lineMatrix();
        int[] bad = {0, 2, 1, 4, 3, 0};
        int[] better = TwoOpt.improve(bad, d);

        assertTrue(TwoOpt.length(better, d) < TwoOpt.length(bad, d));
        assertEquals(8.0, TwoOpt.length(better, d), 1e-9);   // optimal: 0-1-2-3-4-0
        assertEquals(0, better[0]);
        assertEquals(0, better[better.length - 1]);
    }
}
