import { motion } from "framer-motion";
import * as DataTableModule from "react-data-table-component";
import type { TableColumn, TableStyles } from "react-data-table-component";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

/* -------------------------------------------------------------------------- */
/* CJS / ESM FIX                                                              */
/* -------------------------------------------------------------------------- */
/* Styles                                                                     */
/* -------------------------------------------------------------------------- */
const customStyles: TableStyles = {
  table: {
    style: {
      backgroundColor: "transparent",
      borderRadius: "8px",
      boxShadow: "00px 2px 10px rgba(0, 0, 0, 0.05)", // Soft shadow around the table
    },
  },
  headRow: {
    style: {
      background: "#fff",
      minHeight: "56px",
      borderBottom: "2px solid #E5E7EB",
      color: "#4B5563", // Slightly darkened text color
    },
  },
  headCells: {
    style: {
      fontWeight: 600,
      fontSize: "14px", // Slightly bigger font
      color: "#111827",
      padding: "16px",
      textTransform: "uppercase",
      letterSpacing: "0.5px", // Added spacing between letters for header clarity
    },
  },
  rows: {
    style: {
      minHeight: "60px",
      backgroundColor: "#FFFFFF",
      borderBottom: "1px solid #E5E7EB",
      transition: "background-color 0.3s ease", // Smooth hover transition
    },
    highlightOnHoverStyle: {
      backgroundColor: "#F1F5F9", // Soft hover effect
      boxShadow: "inset 4px 0px 0px 0px #65c38c", // Highlighting the row
      cursor: "pointer",
    },
  },
  cells: {
    style: {
      padding: "16px",
      textAlign: "center", // Centered text for a cleaner look
      fontSize: "14px",
    },
  },
  pagination: {
    style: {
      borderTop: "2px solid #E5E7EB",
      padding: "14px",
      background: "#FAFAFA",
      borderBottomLeftRadius: "16px",
      borderBottomRightRadius: "16px",
    },
    pageButtonsStyle: {
      borderRadius: "8px",
      height: "36px",
      width: "36px",
      margin: "0 4px",
      cursor: "pointer",
      transition: "all 0.2s ease",
      backgroundColor: "transparent",
      fill: "#6B7280",
      "&:hover:not(:disabled)": {
        backgroundColor: "#EFF6FF",
        fill: "#3B82F6", // Change color on hover
      },
      "&:disabled": {
        cursor: "not-allowed",
        fill: "#D1D5DB",
      },
    },
  },
};

/* -------------------------------------------------------------------------- */
/* Props                                                                      */
/* -------------------------------------------------------------------------- */
export type TableProps<T> = {
  columns: TableColumn<T>[];
  data: T[];

  /* Pagination */
  pagination?: boolean;
  paginationServer?: boolean;
  pageSize?: number;
  totalRows?: number;

  onPageChange?: (page: number) => void;
  onPageSizeChange?: (pageSize: number) => void;

  /* State */
  loading?: boolean;

  /* UI */
  noDataText?: string;
};

/* -------------------------------------------------------------------------- */
/* Component                                                                  */
/* -------------------------------------------------------------------------- */

const SkeletonTable = ({ columns }: { columns: number }) => (
  <div className="divide-y divide-gray-200">
    {Array.from({ length: 5 }).map((_, rowIndex) => (
      <div key={rowIndex} className="flex">
        {Array.from({ length: columns }).map((__, colIndex) => (
          <div key={colIndex} className="flex-1 p-4">
            <Skeleton height={16} />
          </div>
        ))}
      </div>
    ))}
  </div>
);

function Table<T>({
  columns,
  data,
  pagination = false,
  paginationServer = false,
  pageSize = 10,
  totalRows,
  onPageChange,
  onPageSizeChange,
  loading = false,
  noDataText = "No data available",
}: TableProps<T>) {
  const DataTable = (DataTableModule as any).default.default;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="overflow-hidden rounded-2xl border border-gray-200 bg-white"
    >
      {loading ? (
        <SkeletonTable columns={columns.length} />
      ) : (
        <DataTable
          columns={columns}
          data={data}
          responsive
          highlightOnHover
          progressPending={loading}
          pagination={pagination}
          paginationServer={paginationServer}
          paginationTotalRows={totalRows}
          paginationPerPage={pageSize}
          paginationRowsPerPageOptions={[5, 10, 20, 50]}
          onChangePage={onPageChange}
          onChangeRowsPerPage={(size: any) => onPageSizeChange?.(size)}
          customStyles={customStyles}
          noDataComponent={
            !loading && (
              <div className="py-12 text-center text-gray-500">
                {noDataText}
              </div>
            )
          }
        />
      )}
    </motion.div>
  );
}
export default Table;
