import { ref } from "vue";

const open = ref(true);
export function useSidebar() {
    const toggleSidebar = () => {
        open.value = !open.value;
    };

    return { open, toggleSidebar };
}
