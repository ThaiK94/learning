package org.example;

//TIP To <b>Run</b> code, press <shortcut actionId="Run"/> or
// click the <icon src="AllIcons.Actions.Execute"/> icon in the gutter.
public class Main {
    static void main() {
        //Given an integer array nums, return true if any value appears more than once in the array, otherwise return false.
        //
        //Example 1:
        //
        //Input: nums = [1, 2, 3, 3]
        //
        //Output: true
        //
        //Example 2:
        //
        //Input: nums = [1, 2, 3, 4]
        //
        //Output: false

        //my solution
        Solution sol = new Solution();
        int[] myArr= {1, 2, 3, 3};

        System.out.println(sol.hasDuplicate(myArr));

        //best practice
    }
}

class Solution {

    public boolean hasDuplicate(int[] nums) {
        //my solution O(n^2) no bueno
        for(int i = 0; i< nums.length; i++){
            for(int j = i+1; j<nums.length; j++){
                if(nums[i] == nums[j]){
                    return true;
                }
            }
        }
        return false;

        //better solution O(n) it works because sets cant have duplicates
        //if statement: add() returns a boolean return true if successfully added else false if already there
        //if is saying if already there so if false; then return true for it is duplicate
//        Set<Integer> seen = new HashSet<>();
//        for (int n : nums) {
//            if (!seen.add(n)) {   // add returns false if it was already there
//                return true;
//            }
//        }
//        return false;
    }
}
