import { createStore } from 'vuex';

const store = createStore({
  state() {
    // Load memories from localStorage, or use default values if none exist
    const storedMemories = localStorage.getItem('memories');
    return {
      memories: storedMemories ? JSON.parse(storedMemories) : [
        {
          id: "m1",
          image: "https://static.thairath.co.th/media/dFQROr7oWzulq5Fa5LREIYhO7iyAMTIyrvoKE0fAwiy0gFhn8ErQCvoiOZOfBaq1q9a.jpg",
          title: "การท่องเที่ยว",
          description: "การท่องเที่ยวในภาคใต้",
        },
        {
          id: "m2",
          image: "https://www.hfocus.org/sites/default/files/styles/hfocus_super_cover/public/2023-03/xxkkalangkay.png?itok=Humh0up8",
          title: "การออกกำลังกาย",
          description: "เล่นแบดมินตัน",
        },
        {
          id: "m3",
          image: "https://image.makewebcdn.com/makeweb/m_1920x0/hpFPDD7Cp/service/pexels_ketut_subiyanto_4473864.jpg",
          title: "การนอน",
          description: "นอนไม่เกิน 5 ทุ่ม",
        },
        {
          id: "m4",
          image: "https://coop.hcu.ac.th/wp-content/uploads/2018/11/money-2724241_640.jpg",
          title: "การใช้จ่ายเงิน",
          description: "เก็บออมเดือนละ 1,500",
        }
      ] 
    } // Default memories if localStorage is empty
  },
  mutations: {
    addMemory(state, memoryData) {
      const newMemory = {
        id: new Date().toISOString(),
        title: memoryData.title,
        image: memoryData.imageUrl,
        description: memoryData.description,
      };

      state.memories.unshift(newMemory);
      // Persist the updated memories list to localStorage
      localStorage.setItem('memories', JSON.stringify(state.memories));
    },
  },
  actions: {
    addMemory(context, memoryData) {
      context.commit("addMemory", memoryData);
    },
  },
  getters: {
    memories(state) {
      return state.memories;
    },
    memoryById(state) {
      return (memoryId) => {
        return state.memories.find((memory) => memory.id === memoryId);
      };
    },
  },
});

export default store;