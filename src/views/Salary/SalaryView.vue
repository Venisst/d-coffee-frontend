<<<<<<< HEAD
<template>
  <div class="body-wrap">
    <div class="container" style="width: 600px">
      <div class="content">
        <div class="main" style="width: 100%">
          <div class="content-wrap aligncenter">
            <table style="width: 100%" cellpadding="0" cellspacing="0">
              <tbody>
                <tr>
                  <td class="content-block">
                    <h2>D-Coffee</h2>
                  </td>
                </tr>
                <tr>
                  <td class="content-block">
                    <table class="invoice">
                      <tbody>
                        <tr>
                          <td>
                            Anna Smith<br />Invoice #0001<br />April 07 2023
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <table
                              class="invoice-items"
                              cellpadding="0"
                              cellspacing="0"
                            >
                              <tbody>
                                <tr>
                                  <td>Drink 1</td>
                                  <td class="alignright">฿ 60</td>
                                </tr>
                                <tr>
                                  <td>Drink 2</td>
                                  <td class="alignright">฿ 60</td>
                                </tr>
                                <tr>
                                  <td>Drink 3</td>
                                  <td class="alignright">฿ 60</td>
                                </tr>
                                <tr class="total">
                                  <td class="alignright" style="width: 80%">
                                    Total
                                  </td>
                                  <td class="alignright">฿ 120</td>
                                </tr>
                              </tbody>
                            </table>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td class="content-block">
                    <a>Thanks for order</a>
                  </td>
                </tr>
                <tr>
                  <td class="content-block">
                    Faculty of Allied Health Sciences, Burapha University, Chon
                    Buri, Thailand
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
=======
<script lang="ts" setup>
import { useSalaryStore } from "@/stores/salary";
import type Salary from "@/types/Salary";
import { onMounted, ref } from "vue";

// interface Employee {
//   id: number;
//   name: string;
//   date: number;
//   salary: number;
//   status: string;
// }

// const employees = ref<Employee[]>([
//   { id: 1, name: "ไข่กับไก่", date: 6, salary: 18000, status: "unpaid" },
//   { id: 2, name: "เป็นไรเอ่ย", date: 4, salary: 15000, status: "unpaid" },
//   { id: 3, name: "Manonkan", date: 2, salary: 13000, status: "unpaid" },
// ]);

const ssStore = useSalaryStore();

function pay(salary: Salary) {
  ssStore.updateSalary(salary);
  salary.status = "Paid";
}

onMounted(async () => {
  await ssStore.getSalarys();
  const a = await ssStore.getSalarys();
  console.log(ssStore.salarys);
});
</script>

<template>
  <v-table>
    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Work-Hour</th>
        <th>Date</th>
        <th>Salary</th>
        <th>Status</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="item of ssStore.salarys" :key="item.id">
        <td>{{ item.id }}</td>
        <td>{{ item.checkinout?.employee?.name }}</td>
        <td>{{ item.workhour }}</td>
        <td>{{ item.date }}</td>
        <td>{{ item.salary }}</td>
        <td>
          <span
            :class="{
              'status paid': item.status === 'Paid',
              'status unpaid': item.status === 'Un Paid',
            }"
          >
            {{ item.status }}
          </span>
        </td>
        <td>
          <button v-if="item.status === 'Un Paid'" @click="pay(item)">
            Pay
          </button>
        </td>
      </tr>
    </tbody>
  </v-table>

  <!-- <v-table>
    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Total-Hour</th>
        <th>Salary</th>
        <th>Status</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(employee, index) in employees" :key="index">
        <td>{{ employee.id }}</td>
        <td>{{ employee.name }}</td>
        <td>{{ employee.date }}</td>
        <td>{{ employee.salary }}</td>

        <td>
          <span
            :class="{
              'status paid': employee.status === 'paid',
              'status unpaid': employee.status === 'unpaid',
            }"
          >
            {{ employee.status }}
          </span>
        </td>

        <td>
          <button v-if="employee.status === 'unpaid'" @click="pay(employee)">
            Pay
          </button>
        </td>
      </tr>
    </tbody>
  </v-table> -->
>>>>>>> dc31ced341259993fbfbdc74bc421c874ed8588f
</template>
<style>
/* -------------------------------------
    GLOBAL
    A very basic CSS reset
------------------------------------- */
* {
  margin: 0;
  padding: 0;
  font-family: "Helvetica Neue", "Helvetica", Helvetica, Arial, sans-serif;
  box-sizing: border-box;
  font-size: 14px;
}

img {
  max-width: 100%;
}

body {
  -webkit-font-smoothing: antialiased;
  -webkit-text-size-adjust: none;
  width: 100% !important;
  height: 100%;
  line-height: 1.6;
}

/* Let's make sure all tables have defaults */
table td {
  vertical-align: top;
}

/* -------------------------------------
    BODY & CONTAINER
------------------------------------- */
body {
  background-color: #f6f6f6;
}

.body-wrap {
  background-color: #f6f6f6;
  width: 100%;
}

.container {
  display: block !important;
  max-width: 600px !important;
  margin: 0 auto !important;
  /* makes it centered */
  clear: both !important;
}

.content {
  max-width: 600px;
  margin: 0 auto;
  display: block;
  padding: 20px;
}

/* -------------------------------------
    HEADER, FOOTER, MAIN
------------------------------------- */
.main {
  background: #fff;
  border: 1px solid #e9e9e9;
  border-radius: 3px;
}

.content-wrap {
  padding: 20px;
}

.content-block {
  padding: 0 0 20px;
}

.header {
  width: 100%;
  margin-bottom: 20px;
}

.footer {
  width: 100%;
  clear: both;
  color: #999;
  padding: 20px;
}
.footer a {
  color: #999;
}
.footer p,
.footer a,
.footer unsubscribe,
.footer td {
  font-size: 12px;
}

/* -------------------------------------
    TYPOGRAPHY
------------------------------------- */
h1,
h2,
h3 {
  font-family: "Helvetica Neue", Helvetica, Arial, "Lucida Grande", sans-serif;
  color: #000;
  margin: 40px 0 0;
  line-height: 1.2;
  font-weight: 400;
}

h1 {
  font-size: 32px;
  font-weight: 500;
}

h2 {
  font-size: 24px;
}

h3 {
  font-size: 18px;
}

h4 {
  font-size: 14px;
  font-weight: 600;
}

p,
ul,
ol {
  margin-bottom: 10px;
  font-weight: normal;
}
p li,
ul li,
ol li {
  margin-left: 5px;
  list-style-position: inside;
}

/* -------------------------------------
    OTHER STYLES THAT MIGHT BE USEFUL
------------------------------------- */
.last {
  margin-bottom: 0;
}

.first {
  margin-top: 0;
}

.aligncenter {
  text-align: center;
}

.alignright {
  text-align: right;
}

.alignleft {
  text-align: left;
}

.clear {
  clear: both;
}

/* -------------------------------------
    ALERTS
    Change the class depending on warning email, good email or bad email
------------------------------------- */
.alert {
  font-size: 16px;
  color: #fff;
  font-weight: 500;
  padding: 20px;
  text-align: center;
  border-radius: 3px 3px 0 0;
}
.alert a {
  color: #fff;
  text-decoration: none;
  font-weight: 500;
  font-size: 16px;
}
.alert.alert-warning {
  background: #f8ac59;
}
.alert.alert-bad {
  background: #ed5565;
}
.alert.alert-good {
  background: #1ab394;
}

/* -------------------------------------
    INVOICE
    Styles for the billing table
------------------------------------- */
.invoice {
  margin: 40px auto;
  text-align: left;
  width: 80%;
}
.invoice td {
  padding: 5px 0;
}
.invoice .invoice-items {
  width: 100%;
}
.invoice .invoice-items td {
  border-top: #eee 1px solid;
}
.invoice .invoice-items .total td {
  border-top: 2px solid #333;
  border-bottom: 2px solid #333;
  font-weight: 700;
}

/* -------------------------------------
    RESPONSIVE AND MOBILE FRIENDLY STYLES
------------------------------------- */
@media only screen and (max-width: 640px) {
  h1,
  h2,
  h3,
  h4 {
    font-weight: 600 !important;
    margin: 20px 0 5px !important;
  }

  h1 {
    font-size: 22px !important;
  }

  h2 {
    font-size: 18px !important;
  }

  h3 {
    font-size: 16px !important;
  }

  .container {
    width: 100% !important;
  }

  .content,
  .content-wrap {
    padding: 10px !important;
  }

  .invoice {
    width: 100% !important;
  }
}
</style>
