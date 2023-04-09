<script setup lang="ts">
import { ref } from "vue";
import { useOrderStore } from "@/stores/order";
import { useProductStore } from "@/stores/product";
const productStore = useProductStore();
const OrderStore = useOrderStore();
const selection = ref();
</script>

<template>
  <div class="text-center">
    <v-dialog v-model="productStore.dialogAdd" width="650px">
      <v-card v-if="productStore.editedProduct.categoryId == 1">
        <v-card-text> Options </v-card-text>
        <v-card-text> ระดับความหวาน </v-card-text>
        <v-radio-group>
          <v-radio label="25%" value="1"></v-radio>
          <v-radio label="50%" value="2"></v-radio>
          <v-radio label="75%" value="3"></v-radio>
          <v-radio label="100%" value="4"></v-radio>
        </v-radio-group>
        <v-card-text>ท้อปปิ้ง</v-card-text>

        <v-radio-group>
          <v-radio label="วิปครีม" value="1"></v-radio>
          <v-radio label="เยลลี่" value="2"></v-radio>
          <v-radio label="ไข่มุก" value="3"></v-radio>
        </v-radio-group>

        <v-card-text>
          <span class="subheading">เลือกขนาด</span>

          <v-chip-group
            v-model="selection"
            selected-class="text-deep-purple-accent-4"
            mandatory
          >
            <v-chip>S</v-chip>
            <v-chip>M</v-chip>
            <v-chip>L</v-chip>
            <v-chip>XL</v-chip>
          </v-chip-group>
        </v-card-text>

        <v-col>
          <v-btn
            @click="OrderStore.addNewOrderItem(productStore.editedProduct)"
            block
            color="primary"
            >Add to cart</v-btn
          ></v-col
        >
      </v-card>

      <!-- ////////////////////////// -->
      <v-card v-if="productStore.editedProduct.categoryId == 2">
        <v-card-text> Options </v-card-text>
        <v-radio-group>
          <v-radio label="พิเศษ" value="1"></v-radio>
          <v-radio label="ธรรมดา" value="2"></v-radio>
        </v-radio-group>

        <v-col>
          <v-btn
            @click="OrderStore.addNewOrderItem(productStore.editedProduct)"
            block
            color="primary"
            >Add to cart</v-btn
          ></v-col
        >
      </v-card>

      <!-- /////////////////// -->
      <v-card v-if="productStore.editedProduct.categoryId == 3">
        <v-card-text> Options </v-card-text>
        <v-card-text> เพิ่มเติม </v-card-text>
        <v-radio-group>
          <v-radio label="เพิ่มครีม" value="1"></v-radio>
          <v-radio label="เพิ่มท๊อปปิ้ง" value="2"></v-radio>
        </v-radio-group>
        <v-card-text>เลือก 1 อย่าง(ไม่จำเป็นต้องระบุ)</v-card-text>

        <v-radio-group>
          <v-radio label="set a" value="1"></v-radio>
          <v-radio label="set b" value="2"></v-radio>
          <v-radio label="set c" value="3"></v-radio>
        </v-radio-group>

        <v-col>
          <v-btn
            @click="OrderStore.addNewOrderItem(productStore.editedProduct)"
            block
            color="primary"
            >Add to cart</v-btn
          ></v-col
        >
      </v-card>
    </v-dialog>
  </div>
</template>
