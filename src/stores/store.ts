import { ref, computed, watch } from "vue";
import { defineStore } from "pinia";
import type Store from "@/types/Store";
import storeService from "@/services/store";
import { useLoadingStore } from "./loading";
import { useMessageStore } from "./message";
import customer from "@/services/customer";

export const useStoreStore = defineStore("Store", () => {
  const loadingStore = useLoadingStore();
  const messageStore = useMessageStore();
  const dialog = ref(false);
  const stores = ref<Store[]>([]);
  const editedStore = ref<Store>({ name: "", address: "", tel: "" });

  watch(dialog, (newDialog, oldDialog) => {
    console.log(newDialog);
    if (!newDialog) {
      editedStore.value = { name: "", address: "", tel: "" };
    }
  });
  async function getStores() {
    loadingStore.isLoading = true;
    try {
      const res = await storeService.getStores();
      stores.value = res.data;
    } catch (e) {
      console.log(e);
      messageStore.showError("ไม่สามารถดึงข้อมูล Store ได้");
    }
    loadingStore.isLoading = false;
  }

  async function saveStore() {
    loadingStore.isLoading = true;
    try {
      if (editedStore.value.id) {
        const res = await storeService.updateStore(
          editedStore.value.id,
          editedStore.value
        );
      } else {
        const res = await storeService.saveStore(editedStore.value);
      }

      dialog.value = false;
      await getStores();
    } catch (e) {
      messageStore.showError("ไม่สามารถบันทึก Store ได้");
      console.log(e);
    }
    loadingStore.isLoading = false;
  }

  async function deleteStore(id: number) {
    loadingStore.isLoading = true;
    try {
      const res = await storeService.deleteStore(id);
      await getStores();
    } catch (e) {
      console.log(e);
      messageStore.showError("ไม่สามารถลบ Store ได้");
    }
    loadingStore.isLoading = false;
  }
  function editStore(store: Store) {
    editedStore.value = JSON.parse(JSON.stringify(store));
    dialog.value = true;
  }

  async function searchStore(event: Event) {
    const { target } = event;
    const key = (target as HTMLButtonElement).value;
    // loadingStore.isLoading = true;
    try {
      let data = [];
      if (key) {
        const res = await storeService.getStoreByName(key);
        data = res.data;
      } else {
        const res = await storeService.getStores();
        data = res.data;
      }
      stores.value = data;
    } catch (e) {
      console.log(e);
      // messageStore.showError("ไม่สามารถดึงข้อมูลได้");
    }
    // loadingStore.isLoading = false;
  }

  return {
    stores,
    getStores,
    dialog,
    editedStore,
    saveStore,
    editStore,
    searchStore,
    deleteStore,
  };
});
