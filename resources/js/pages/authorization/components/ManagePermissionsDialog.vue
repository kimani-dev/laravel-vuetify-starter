<script setup lang="ts">
import { updatePermissions } from "@/actions/App/Http/Controllers/Authorization/RoleController";
import Dialog from "@/components/Dialog.vue";
import { capitalize } from "@/lib/utils";
import { UserPermission, UserRole } from "@/types/authorization";
import { useForm } from "@inertiajs/vue3";
import { computed } from "vue";

const props = defineProps<{
    role: UserRole;
    allPermissions: UserPermission[];
}>();

const dialog = defineModel<boolean>("modelValue", { default: false });

const groupPermissions = computed(() =>
    props.allPermissions?.reduce<Record<string, UserPermission[]>>(
        (acc, permission) => {
            if (Array.isArray(acc[permission.group]))
                acc[permission.group].push(permission);
            else acc[permission.group] = [permission];
            return acc;
        },
        {},
    ),
);

const permissionForm = useForm({
    permissions: props.role.permissions?.map((p) => p.id) ?? [],
});

function submit() {
    permissionForm.submit(updatePermissions({ role: props.role.id }), {
        preserveState: true,
        onSuccess: () => {
            permissionForm.reset();
            dialog.value = false;
        },
        onError: (errors) => console.log(errors),
    });
}
</script>

<template>
    <Dialog
        v-model="dialog"
        title="Manage permissions"
        :subtitle="`Manage permissions for ${role.name} role`"
        action-button-text="Update Permissions"
        :loading="permissionForm.processing"
        @action-button-click="submit"
    >
        <!-- re expose slots -->
        <template v-for="(_, slot) in $slots" #[slot]="scope">
            <slot :name="slot" v-bind="scope" />
        </template>

        <!-- permissions -->
        <div
            class="mt-2"
            v-for="(permissions, group) in groupPermissions"
            :key="group"
        >
            <p class="text-body-2 font-weight-medium">{{ group }}</p>
            <v-checkbox
                v-for="permission in permissions"
                :key="permission.id"
                v-model="permissionForm.permissions"
                :label="capitalize(permission.name)"
                :value="permission.id"
                hide-details="auto"
            />
        </div>
    </Dialog>
</template>
