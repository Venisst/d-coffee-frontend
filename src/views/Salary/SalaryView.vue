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
</template>

<style>
table {
  border-collapse: collapse;
  width: 100%;
}

th,
td {
  text-align: left;
  padding: 8px;
  border-bottom: 1px solid #ddd;
}

tr:hover {
  background-color: #f5f5f5;
}

.status {
  display: inline-block;
  padding: 5px 10px;
  border-radius: 20px;
  color: white;
  font-weight: bold;
}

.paid {
  background-color: green;
}

.unpaid {
  background-color: red;
}

button {
  background-color: rgb(115, 230, 128);
  color: white;
  padding: 5px 10px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

button:hover {
  background-color: rgb(216, 216, 216);
}
</style>
