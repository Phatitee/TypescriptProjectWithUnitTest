import { merge } from './merge';

describe('merge function', () => {
    describe('Basic functionality', () => {
        test('should merge three non-empty sorted arrays', () => {
            const result = merge([1, 3, 5], [2, 4, 6], [9, 7, 3]);
            expect(result).toEqual([1, 2, 3, 3, 4, 5, 6, 7, 9]);
        });

        test('should handle arrays with single elements', () => {
            const result = merge([1], [2], [3]);
            expect(result).toEqual([1, 2, 3]);
        });

        test('should merge arrays with duplicate values', () => {
            const result = merge([1, 2, 2], [2, 3, 3], [5, 4, 2]);
            expect(result).toEqual([1, 2, 2, 2, 2, 3, 3, 4, 5]);
        });
    });

    describe('Edge cases with empty arrays', () => {
        test('should handle all empty arrays', () => {
            const result = merge([], [], []);
            expect(result).toEqual([]);
        });

        test('should handle empty collection_1', () => {
            const result = merge([], [1, 2, 3], [6, 5, 4]);
            expect(result).toEqual([1, 2, 3, 4, 5, 6]);
        });

        test('should handle empty collection_2', () => {
            const result = merge([1, 2, 3], [], [6, 5, 4]);
            expect(result).toEqual([1, 2, 3, 4, 5, 6]);
        });

        test('should handle empty collection_3', () => {
            const result = merge([1, 3, 5], [2, 4, 6], []);
            expect(result).toEqual([1, 2, 3, 4, 5, 6]);
        });

        test('should handle two empty arrays', () => {
            const result = merge([], [], [5, 3, 1]);
            expect(result).toEqual([1, 3, 5]);
        });
    });

    describe('Various value ranges', () => {
        test('should handle negative numbers', () => {
            const result = merge([-5, -2, 0], [-3, -1, 1], [3, 2, -4]);
            expect(result).toEqual([-5, -4, -3, -2, -1, 0, 1, 2, 3]);
        });

        test('should handle all same values', () => {
            const result = merge([5, 5, 5], [5, 5], [5, 5, 5, 5]);
            expect(result).toEqual([5, 5, 5, 5, 5, 5, 5, 5, 5]);
        });

        test('should handle large numbers', () => {
            const result = merge([100, 200, 300], [150, 250], [500, 400, 50]);
            expect(result).toEqual([50, 100, 150, 200, 250, 300, 400, 500]);
        });
    });

    describe('Different array sizes', () => {
        test('should handle arrays of very different lengths', () => {
            const result = merge([1], [2, 3, 4, 5, 6, 7, 8], [10, 9]);
            expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
        });

        test('should merge when collection_1 is longest', () => {
            const result = merge([1, 2, 3, 4, 5, 6, 7], [8], [10, 9]);
            expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
        });

        test('should merge when collection_3 is longest', () => {
            const result = merge([1], [2], [10, 9, 8, 7, 6, 5, 4, 3]);
            expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
        });
    });

    describe('Special scenarios', () => {
        test('should handle interleaved values', () => {
            const result = merge([1, 4, 7], [2, 5, 8], [9, 6, 3]);
            expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        });

        test('should handle zero values', () => {
            const result = merge([0, 0, 1], [0, 2], [3, 0, 0]);
            expect(result).toEqual([0, 0, 0, 0, 0, 1, 2, 3]);
        });

        test('should verify result is sorted', () => {
            const result = merge([10, 20, 30], [15, 25, 35], [50, 40, 5]);
            // Verify each element is <= the next element
            for (let i = 0; i < result.length - 1; i++) {
                expect(result[i]).toBeLessThanOrEqual(result[i + 1]);
            }
        });

        test('should preserve all elements from input arrays', () => {
            const arr1 = [1, 2, 3];
            const arr2 = [4, 5];
            const arr3 = [8, 7, 6];
            const result = merge(arr1, arr2, arr3);

            expect(result.length).toBe(arr1.length + arr2.length + arr3.length);
        });
    });
});
