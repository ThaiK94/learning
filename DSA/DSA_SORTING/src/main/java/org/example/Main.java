package org.example;

import java.util.Arrays;


public class Main {
    static void main() {
        int nums[] = {18, 6, 11,9 ,29 ,14 ,16 ,4 ,23 ,8 ,26};
        int bubbleResult[] = bubbleSort(Arrays.copyOf(nums, nums.length));
        int selectionResult[] = selectionSort(Arrays.copyOf(nums, nums.length));
        int insertionResult[] = insertionSort(Arrays.copyOf(nums, nums.length));
        int quickResult[] = quickSort(nums, 0, nums.length-1);

        System.out.println("Before sorting");
        for(int num:nums){
            System.out.print(num+" ");
        }

        System.out.println();
        System.out.println("After sorting using Bubble Sort");

        for(int num: bubbleResult){
            System.out.print(num+" ");
        }

        System.out.println();
        System.out.println("After sorting using Selection Sort");
        for(int num: selectionResult){
            System.out.print(num+" ");
        }

        System.out.println();
        System.out.println("After sorting using Insertion Sort");
        for(int num: insertionResult){
            System.out.print(num+" ");
        }


        System.out.println();
        System.out.println("After sorting using quickSort Sort");
        for(int num: quickResult){
            System.out.print(num+" ");
        }

    }

    public static int[] bubbleSort(int[] nums) {
        //{18, 6, 11,9 ,29 ,14 ,16 ,4 ,23 ,8 ,26};
        int temp;

        for(int i =0; i<nums.length; i++){
            for(int j = 0; j< nums.length-i-1;j++){
                if(nums[j] > nums[j+1]){
                    temp = nums[j];
                    nums[j]=nums[j+1];
                    nums[j+1] = temp;
                }
            }
        }
        return nums;
    }

    public static int[] selectionSort(int[] nums){
        //{18, 6, 11,9 ,29 ,14 ,16 ,4 ,23 ,8 ,26};
        int minIndex;
        int temp;
        for(int i = 0; i < nums.length-1; i++){
            minIndex=i;
            for(int j =i+1; j< nums.length;j++){
                if(nums[minIndex] > nums[j]){
                    minIndex = j;
                }
            }
            temp = nums[minIndex];
            nums[minIndex] = nums[i];
            nums[i] = temp;

        }
        return nums;
    }


    //O(n) on nearly sorted arrs so good on nearly sorted or small arrays
    public static int[] insertionSort(int[] nums){
        //{3,2,1}

        for(int i =1; i<nums.length; i++){
            int key = nums[i];
            int j = i-1;
            while(j>= 0 && nums[j]>key){
                nums[j+1] = nums[j];
                j--;
            }
            nums[j+1] = key;
        }
        return nums;
    }

    //VERY IMPORTANT QUICK SORT MAKE SURE U UNDERSTAND
    //O(nlogn) most of the time but is O(n^2) if the pivot is on the extreme low or high, wont be able to split
    //the arr during partition so basically your just going through every element in arr
    public static int[] quickSort(int[] arr, int low, int high){
        if(low<high){
            
            int pi = partition(arr,low,high);
            
            quickSort(arr, low, pi-1);
            quickSort(arr, pi+1 ,high);
        }

        return arr;

    }

    private static int partition(int[] arr, int low, int high) {
        int pivot = arr[high];
        int i = low-1;
        for(int j = low; j<high; j++){
            if(arr[j]<pivot){
                i++;
                int temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
        }
        int temp = arr[i+1];
        arr[i+1] = arr[high];
        arr[high] = temp;
        return i+1;
    }
}
