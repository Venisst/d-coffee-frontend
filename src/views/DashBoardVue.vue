<script setup lang="ts"></script>
<template>
  <v-container>
    <v-row>
      <v-spacer></v-spacer>
      <v-col cols="5"
        ><v-text-field label="Search" dense flat></v-text-field>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="16" sm="10" md="3" lg="4">
        <v-card class="mx-auto" max-width="400">
          <v-img
            src="https://lh3.googleusercontent.com/atHVp8_BWABNk-TxpvTByePtsEvgXJmitY7rgHK7DLCLwWoDneD6eymP85Xxc6gSd_gp0ci-Tni49ryQavwznn06fKtL69W9c6BlaiUT"
            height="180px"
          ></v-img>
          <v-card-text>
            <p class="text-h4 text--primary">Monthly Sales</p>
            <div class="text--primary">Very Good</div>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="16" sm="10" md="3" lg="4">
        <v-card class="mx-auto" max-width="400">
          <v-img
            src="https://lh3.googleusercontent.com/QVtKUTpfFvp6ESd0wmMdlSyUjYVmkr4SR2r-o3qsCb6vJQNt98BlBvOURzLJwvTvr0fUpV8kBHFCiFti3Uf1BypYwmducY_N-Ke3ULyj"
            height="180px"
          ></v-img>
          <v-card-text>
            <p class="text-h4 text--primary">Daily Sales</p>
            <div class="text--primary">55% increase in today's sales</div>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="16" sm="10" md="3" lg="4">
        <v-card class="mx-auto" max-width="400">
          <v-img
            src="https://lh3.googleusercontent.com/JD-hfelCJSBmjMW0bH9r-cvA5JbHEYi5paT9UfIcM2r6S5-P_0WQO5L-k8kcsdN33YHv-vAjSiJMiIlJM904x1tK_3lOSBj8SiMk-tCp"
            height="180px"
          ></v-img>
          <v-card-text>
            <p class="text-h4 text--primary">Completed Tasks</p>
            <div class="text--primary">Last Last Campaign Performance</div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
  <v-row>
    <v-col>
      <v-card class="max-auto" max-width="300">
        <v-img
          src="https://lh3.googleusercontent.com/PBlLE6GKNUvEHQAJ6kZJy9wi7BWdgCJs4JjkHq4aLRfOvqP6DiJOAy5_KmHOjI2noXTAe18A1NV-trn5Qy8MBLzYy8QEg_gSFK_AkrZJ_A"
          height="50px"
          class="llll"
        ></v-img>
        <div class="tttt">
          <v-card-text>
            <div class="text--primary">Revenue</div>
            <p class="text-h4 text--primary">+35,450</p>
          </v-card-text>
        </div>
      </v-card>
    </v-col>
    <v-col>
      <v-card class="max-auto" max-width="300">
        <v-img
          src="https://assets.simpleanalytics.com/press/logo-ratio-1-1/rounded.svg"
          height="50px"
        ></v-img>
        <div class="tttt">
          <v-card-text>
            <div class="text--primary">Rate Sales</div>
            <p class="text-h4 text--primary">80.21%</p>
          </v-card-text>
        </div>
      </v-card>
    </v-col>
    <v-col>
      <v-card class="max-auto" max-width="300">
        <v-img
          src="https://img.freepik.com/premium-vector/pie-graph-icon-vector-flat-illustration-pie-chart-infographic-ui-business-presentation-isolated-dark-background_547674-355.jpg?w=740"
          height="50px"
        ></v-img>
        <div class="tttt">
          <v-card-text>
            <div class="text--primary">Rating</div>
            <p class="text-h4 text--primary">+999999999</p>
          </v-card-text>
        </div>
      </v-card>
    </v-col>
    <v-col>
      <v-card class="max-auto" max-width="300">
        <v-img
          src="https://img.freepik.com/free-vector/heart-shape-social-media-notification-icon-speech-bubbles-vector-illustration_56104-841.jpg?w=900&t=st=1678639361~exp=1678639961~hmac=b971e827c2f78be64216c1cad49828bdd2c644787dee4f9a1aa0a0ee87571e0a"
          height="50px"
        ></v-img>
        <div class="tttt">
          <v-card-text>
            <div class="text--primary">Rak na jubjub</div>
            <p class="text-h4 text--primary">+9999999999</p>
          </v-card-text>
        </div>
      </v-card>
    </v-col>
  </v-row>
  <v-row>
    <v-col cols="16" sm="10" md="3" lg="4">
      <v-card class="mx-auto" max-width="400">
        <v-toolbar color="brown">
          <v-toolbar-title>Top Sales</v-toolbar-title>
        </v-toolbar>
        <v-list>
          <v-list-item>Product 1</v-list-item>
          <v-list-item>Product 2</v-list-item>
          <v-list-item>Product 3</v-list-item>
          <v-list-item>Product 4</v-list-item>
          <v-list-item>Product 5</v-list-item>
        </v-list>
      </v-card>
    </v-col>

    <v-col cols="16" sm="10" md="3" lg="4">
      <v-card class="mx-auto" max-width="400">
        <v-toolbar color="brown">
          <v-toolbar-title>Unsalable</v-toolbar-title>
        </v-toolbar>
        <v-list>
          <v-list-item>Product 1</v-list-item>
          <v-list-item>Product 2</v-list-item>
          <v-list-item>Product 3</v-list-item>
          <v-list-item>Product 4</v-list-item>
          <v-list-item>Product 5</v-list-item>
        </v-list>
      </v-card>
    </v-col>
    <v-col cols="16" sm="10" md="3" lg="4">
      <v-card class="mx-auto" max-width="400">
        <v-toolbar color="brown">
          <v-toolbar-title>Nearly Out of Stocks</v-toolbar-title>
        </v-toolbar>
        <v-list>
          <v-list-item>Product 1</v-list-item>
          <v-list-item>Product 2</v-list-item>
          <v-list-item>Product 3</v-list-item>
          <v-list-item>Product 4</v-list-item>
          <v-list-item>Product 5</v-list-item>
        </v-list>
      </v-card>
    </v-col>
  </v-row>
</template>

<style scoped>
.v-card {
  height: 100%;
}

.tttt {
  text-align: right;
}

.llll {
  text-align: left;
}
</style>
