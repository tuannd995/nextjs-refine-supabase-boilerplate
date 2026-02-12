"use client";

import { Create, useForm, useSelect } from "@refinedev/antd";
import { Form, Input, Select, Switch } from "antd";

export function PostCreate() {
  const { formProps, saveButtonProps } = useForm();
  const { selectProps: categorySelectProps } = useSelect({
    resource: "categories",
    optionLabel: "name",
    optionValue: "id",
  });

  return (
    <Create saveButtonProps={saveButtonProps}>
      <Form {...formProps} layout="vertical">
        <Form.Item label="Title" name="title" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Slug" name="slug" rules={[{ required: true }]}>
          <Input placeholder="url-friendly-slug" />
        </Form.Item>
        <Form.Item label="Excerpt" name="excerpt">
          <Input.TextArea rows={2} />
        </Form.Item>
        <Form.Item label="Content" name="content">
          <Input.TextArea rows={6} />
        </Form.Item>
        <Form.Item label="Featured image URL" name="featured_image">
          <Input />
        </Form.Item>
        <Form.Item label="Category" name="category_id">
          <Select
            {...categorySelectProps}
            allowClear
            placeholder="Select category"
          />
        </Form.Item>
        <Form.Item
          label="Published"
          name="is_published"
          valuePropName="checked"
          initialValue={false}
        >
          <Switch />
        </Form.Item>
      </Form>
    </Create>
  );
}
