package com.routeiq.optimizer.vrp;

/**
 * 2-opt local search for ONE route.
 * The route is an array of matrix indices that starts and ends at the depot, for example [0, 3, 1, 2, 0].
 * dist[i][j] is the travel cost from i to j. Time windows are NOT checked here: in the full solver,
 * wrap each candidate with your Feasibility check (phase 3).
 */
public final class TwoOpt {

    private TwoOpt() {
    }

    public static int[] improve(int[] route, double[][] dist) {
        int[] best = route.clone();
        boolean improved = true;
        while (improved) {
            improved = false;
            // keep first and last (depot) fixed
            for (int i = 1; i < best.length - 2; i++) {
                for (int j = i + 1; j < best.length - 1; j++) {
                    double before = dist[best[i - 1]][best[i]] + dist[best[j]][best[j + 1]];
                    double after = dist[best[i - 1]][best[j]] + dist[best[i]][best[j + 1]];
                    if (after + 1e-9 < before) {
                        reverse(best, i, j);
                        improved = true;
                    }
                }
            }
        }
        return best;
    }

    public static double length(int[] route, double[][] dist) {
        double total = 0;
        for (int i = 0; i < route.length - 1; i++) {
            total += dist[route[i]][route[i + 1]];
        }
        return total;
    }

    private static void reverse(int[] a, int from, int to) {
        while (from < to) {
            int t = a[from];
            a[from] = a[to];
            a[to] = t;
            from++;
            to--;
        }
    }
}
