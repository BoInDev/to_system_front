<template>
  <!-- Wrapper for border, rounded corners, and padding -->
  <div class="table-container " height="752px">
    <v-simple-table>
      <template v-slot:default >
        <thead>
          <!-- Header with light blue background -->
          <tr style="background-color: #BCE2FB;">
            <th class="text-center">ລຳດັບ</th>
            <th class="text-center">ຊື່ ແລະ ນາມສະກຸນ</th>
            <th class="text-center">ຕຳແໜ່ງ</th>
            <th class="text-center">ຈັດການ</th>
          </tr>
        </thead>
        <tbody>
          <!-- Loop through the corrected data -->
          <tr
            v-for="item in desserts"
            :key="item.id"
          >
            <td class="text-center">{{ item.id }}</td>
            <td class="text-center">{{ item.name }}</td>
            <td class="text-center">{{ item.position }}</td>
            <td class="text-center">
              <v-btn icon color="#0777C2">
                <!-- Use filled icon to match image -->
                <v-icon>mdi-pencil-outline</v-icon>
              </v-btn>
              <v-btn icon color="#CE2122">
                <v-icon>mdi-delete</v-icon>
              </v-btn>
              <v-btn icon color="#6A6A6A">
                <!-- Use filled icon to match image -->
                <v-icon>mdi-eye-outline</v-icon>
              </v-btn>
            </td>
          </tr>
        </tbody>
      </template>
    </v-simple-table>

    <!-- Pagination section centered at the bottom -->
    <div class="pagination-wrapper">
      <v-pagination
        v-model="page"
        :length="5"
        :total-visible="7"
      ></v-pagination>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      // Current page for pagination
      page: 1,
      // Data updated to match the image exactly
      desserts: [
        { id: 1, name: 'phet', position: 'frontend' },
        { id: 2, name: 'tukky', position: 'backend' },
        { id: 3, name: 'phet', position: 'frontend' },
        { id: 4, name: 'phet', position: 'frontend' },
        { id: 5, name: 'phet', position: 'frontend' },
        { id: 6, name: 'phet', position: 'frontend' },
      ],
    }
  },
}
</script>

<style scoped>
/* Main container with border and rounded corners */
.table-container {
  border: 1px solid #E0E0E0;
  border-radius: 8px;
  overflow: hidden; /* Ensures the table header corners are also rounded */
  background-color: #fff;
}

/* Style for alternating row colors */
.v-simple-table tbody tr:nth-child(even) {
  background-color: #F7FAFC; /* Light blue-gray for even rows */
}
.v-simple-table tbody tr:nth-child(odd) {
  background-color: #FFFFFF; /* White for odd rows */
}

/* Wrapper to center the pagination component and add padding */
.pagination-wrapper {
  display: flex;
  justify-content: center;
  padding: 12px 0;
}
</style>
