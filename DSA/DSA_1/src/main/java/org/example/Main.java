package org.example;

//TIP To <b>Run</b> code, press <shortcut actionId="Run"/> or
// click the <icon src="AllIcons.Actions.Execute"/> icon in the gutter.
public class Main {
    static void main() {
        int nums[] = {5,7,8,9, 15, 24, 34, 46};
        int target = 34;

        int result1 = binarySearch(nums, target);
        int result2 = linearSearch(nums, target);

        if(result1 == -1){
            System.out.println("Element not found!");
        }
        else{
            System.out.println("Element found at index: " + result1);
            System.out.println("Element found at index: " + result2);
        }


    }

    public static int linearSearch(int[] arr, int target) {
        int count=0;
        for(int i = 0; i < arr.length - 1; i++){
            count++;
            if(arr[i] == target){
                System.out.println("Linear search took " + count + " steps!");
                return i;

            }
        }
        return -1;
    }

    public static int binarySearch(int[] arr, int target){
        int start = 0;
        int end = arr.length-1;
        int count = 0;

        while(start <= end){
            int mid = start + ((end-start)/2);
            count++;
            if(target == arr[mid]){
                System.out.println("Binary search took "+ count+ " steps!");
                return mid;
            }
            else if(target>arr[mid]){
                start = mid+1;
            }
            else{
                end = mid-1;
            }

        }
        return -1;
    }
}
