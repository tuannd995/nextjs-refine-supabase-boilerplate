"use client";

import { List, useTable, EditButton, DeleteButton } from "@refinedev/antd";
import { Table, Space } from "antd";

export function CategoryList() {
  const { tableProps } = useTable({
    syncWithLocation: true,
    sorters: { initial: [{ field: "name", order: "asc" }] },
  });

  return (
    <List>
      <Table
        {...tableProps}
        rowKey="id"
        pagination={{ ...tableProps.pagination, pageSize: 10 }}
      >
        <Table.Column dataIndex="name" title="Name" />
        <Table.Column dataIndex="slug" title="Slug" />
        <Table.Column
          dataIndex="created_at"
          title="Created"
          render={(v: string) => (v ? new Date(v).toLocaleDateString() : "-")}
        />
        <Table.Column
          title="Actions"
          dataIndex="actions"
          render={(_, record: { id: string }) => (
            <Space>
              <EditButton size="small" recordItemId={record.id} />
              <DeleteButton
                size="small"
                recordItemId={record.id}
                confirmTitle="Delete this category?"
              />
            </Space>
          )}
        />
      </Table>
    </List>
  );
}
