

## Answers to Questions

### 1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

## Ans.

getElementById: এটি শুধুমাত্র একটি নির্দিষ্ট ID (যেমন: #header) যুক্ত এলিমেন্টকে খুঁজে বের করে। এটি সবচেয়ে দ্রুত কাজ করে এবং সবসময় একটি সিঙ্গেল এলিমেন্ট রিটার্ন করে।

getElementsByClassName: এটি একটি নির্দিষ্ট Class Name (যেমন: .btn) যুক্ত সব এলিমেন্টকে খুঁজে বের করে। এটি একটি HTMLCollection (অ্যারের মতো দেখতে) রিটার্ন করে।

querySelector: এটি CSS সিলেক্টর (ID, Class, বা Tag) ব্যবহার করে প্রথম যে এলিমেন্টটি পায় সেটি রিটার্ন করে।

querySelectorAll: এটি CSS সিলেক্টর ব্যবহার করে সব এলিমেন্ট খুঁজে বের করে এবং একটি NodeList রিটার্ন করে।



### 2. How do you create and insert a new element into the DOM?

## Ans.

1. document.createElement('tagName') ।
2. innerText বা innerHTML ব্যবহার ।
3. appendChild() বা prepend() ব্যবহার করে কোনো প্যারেন্ট এলিমেন্টের ভেতরে রাখা।



### 3. What is Event Bubbling? And how does it work?

## Ans.

Event Bubbling হলো এমন একটি প্রসেস যেখানে কোনো এলিমেন্টে ইভেন্ট (যেমন: Click) ঘটলে, সেই ইভেন্টটি তার প্যারেন্ট এলিমেন্টগুলোর দিকে ধীরে ধীরে উপরে উঠতে থাকে ।


### 4. What is Event Delegation in JavaScript? Why is it useful?

## Ans.

Event Delegation হলো এমন একটি টেকনিক যেখানে প্রতিটি চাইল্ড এলিমেন্টে আলাদা আলাদা ইভেন্ট লিসেনার যোগ না করে, তাদের কমন প্যারেন্ট এলিমেন্টে একটি মাত্র ইভেন্ট লিসেনার যোগ করা হয়।

Useful: 
1. যদি ১০০টি লিস্ট আইটেম থাকে, তবে ১০০টি লিসেনার না বানিয়ে ১টি লিসেনার দিয়ে কাজ চালানো যায়।

2. জাভাস্ক্রিপ্ট দিয়ে নতুন কোনো এলিমেন্ট পরে যোগ করা হলেও ইভেন্ট লিসেনারটি কাজ করে (যেহেতু এটি প্যারেন্টে সেট করা)।

### 5. What is the difference between preventDefault() and stopPropagation() methods?

## Ans.

preventDefault: এটি ব্রাউজারের কোনো এলিমেন্টের ডিফল্ট আচরণ থামিয়ে দেয়।

stopPropagation: এটি ইভেন্টের Bubbling হওয়া থামিয়ে দেয়। অর্থাৎ, কোনো চাইল্ড এলিমেন্টে ইভেন্ট ঘটলে সেটি আর উপরে তার প্যারেন্ট এলিমেন্টগুলোর কাছে পৌঁছাবে না।


