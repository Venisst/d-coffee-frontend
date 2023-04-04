<script lang="ts" setup>
import { useUserStore } from "@/stores/user";
import { onMounted, ref } from "vue";
import UserDialog from "./UserDialog.vue";
import ConfirmDialog from "../ConfirmDialog.vue";

const userStore = useUserStore();
const confirmDlg = ref();
onMounted(async () => {
  await userStore.getUsers();
});

const deleteUser = async (id: number) => {
  try {
    await confirmDlg.value.openDialog(
      "Please Confirm",
      `คุณต้องการลบ ${id} หรือไม่`
    );
    await userStore.deleteUser(id);
  } catch (e) {
    /* empty */
  }
};
</script>
<template>
  <UserDialog></UserDialog>
  <v-container>
    <v-row>
      <v-spacer></v-spacer>
      <v-col>
        <div style="width: 450px">
          <v-text-field
            density="compact"
            variant="solo"
            label="Search"
            append-inner-icon="mdi-magnify"
            single-line
            hide-details
          ></v-text-field>
        </div>
      </v-col>

      <v-col>
        <v-btn
          icon="mdi-account-multiple-plus"
          variant="text"
          color="green"
          @click="userStore.dialog = true"
        ></v-btn>
      </v-col>
    </v-row>
  </v-container>

  <v-table>
    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Role</th>
        <th>Email</th>

        <th>Operations</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="item of userStore.users" :key="item.id">
        <td>{{ item.id }}</td>
        <td>{{ item.name }}</td>
        <td>{{ item.role }}</td>
        <td>{{ item.email }}</td>

        <td>
          <v-btn
            icon="mdi-account-edit"
            variant="text"
            size="normal"
            color="green"
            @click="userStore.editUser(item)"
          ></v-btn>
          <v-btn
            icon="mdi-delete-forever"
            variant="text"
            size="normal"
            color="error"
            @click="deleteUser(item.id!)"
          ></v-btn>
        </td>
      </tr>
    </tbody>
  </v-table>
  <ConfirmDialog ref="confirmDlg"></ConfirmDialog>
</template>
