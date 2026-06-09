import { useState } from "react";
import {
  useListProducts,
  useCreateProduct,
  useUpdateProduct,
  useDeleteProduct,
  useGetStatsSummary,
  getListProductsQueryKey,
  getGetStatsSummaryQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

const EMPTY_FORM = {
  name: "", category: "mobiles", brand: "", price: "", imageUrl: "", amazonLink: "",
  aliexpressLink: "", description: "", badge: "", isFeatured: false,
  display: "", processor: "", ram: "", storage: "", battery: "", camera: "", os: "",
};

type FormData = typeof EMPTY_FORM;

export default function AdminDashboard() {
  const qc = useQueryClient();
  const { data, isLoading } = useListProducts({ limit: 100 });
  const { data: stats } = useGetStatsSummary();
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const deleteProduct = useDeleteProduct();

  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState<FormData>(EMPTY_FORM);

  function resetForm() { setForm(EMPTY_FORM); setEditId(null); setShowForm(false); }

  function handleEdit(product: NonNullable<typeof data>["products"][number]) {
    const specs = product.specs as Record<string, string | null> ?? {};
    setForm({
      name: product.name, category: product.category, brand: product.brand,
      price: String(product.price), imageUrl: product.imageUrl, amazonLink: product.amazonLink,
      aliexpressLink: product.aliexpressLink ?? "", description: product.description ?? "",
      badge: product.badge ?? "", isFeatured: product.isFeatured,
      display: specs.display ?? "", processor: specs.processor ?? "",
      ram: specs.ram ?? "", storage: specs.storage ?? "", battery: specs.battery ?? "",
      camera: specs.camera ?? "", os: specs.os ?? "",
    });
    setEditId(product.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const specs = {
      display: form.display || null, processor: form.processor || null,
      ram: form.ram || null, storage: form.storage || null,
      battery: form.battery || null, camera: form.camera || null, os: form.os || null,
    };
    const payload = {
      name: form.name, category: form.category, brand: form.brand,
      price: Number(form.price), imageUrl: form.imageUrl, amazonLink: form.amazonLink,
      aliexpressLink: form.aliexpressLink || null, description: form.description || null,
      badge: form.badge || null, isFeatured: form.isFeatured, specs,
    };

    if (editId) {
      updateProduct.mutate({ id: editId, data: payload }, {
        onSuccess: () => { toast.success("Product updated!"); qc.invalidateQueries({ queryKey: getListProductsQueryKey() }); resetForm(); },
        onError: () => toast.error("Failed to update product"),
      });
    } else {
      createProduct.mutate({ data: payload as Parameters<typeof createProduct.mutate>[0]["data"] }, {
        onSuccess: () => {
          toast.success("Product created!");
          qc.invalidateQueries({ queryKey: getListProductsQueryKey() });
          qc.invalidateQueries({ queryKey: getGetStatsSummaryQueryKey() });
          resetForm();
        },
        onError: () => toast.error("Failed to create product"),
      });
    }
  }

  function handleDelete(id: number, name: string) {
    if (!confirm(`Delete "${name}"?`)) return;
    deleteProduct.mutate({ id }, {
      onSuccess: () => {
        toast.success("Product deleted");
        qc.invalidateQueries({ queryKey: getListProductsQueryKey() });
        qc.invalidateQueries({ queryKey: getGetStatsSummaryQueryKey() });
      },
      onError: () => toast.error("Failed to delete product"),
    });
  }

  const CATS = ["mobiles", "laptops", "watches", "tablets", "accessories"];
  const BADGES = ["", "Best Seller", "Hot Deal", "New"];

  return (
    <div className="text-white">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Product Management</h1>
          <p className="text-sm text-gray-400">Manage your affiliate product catalog</p>
        </div>
        <button
          onClick={() => { setShowForm(true); setEditId(null); setForm(EMPTY_FORM); }}
          className="px-4 py-2 bg-[#FF9900] text-black rounded font-medium hover:bg-[#e88a00] transition-colors text-sm"
        >
          + Add Product
        </button>
      </div>

      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: "Total Products", value: stats.totalProducts, color: "text-[#FF9900]" },
            { label: "Categories", value: stats.totalCategories, color: "text-blue-400" },
            { label: "Total Clicks", value: stats.totalClicks, color: "text-green-400" },
          ].map((s) => (
            <div key={s.label} className="bg-[#161b22] rounded-lg border border-[#30363d] p-4">
              <div className={`text-2xl font-bold ${s.color}`}>{s.value.toLocaleString()}</div>
              <div className="text-sm text-gray-400">{s.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-[#161b22] rounded-lg border border-[#30363d] p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-white">{editId ? "Edit Product" : "Add New Product"}</h2>
            <button type="button" onClick={resetForm} className="text-gray-500 hover:text-white text-xl leading-none">&times;</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {[
              { label: "Product Name *", key: "name", required: true, type: "text" },
              { label: "Brand *", key: "brand", required: true, type: "text" },
              { label: "Price (USD) *", key: "price", required: true, type: "number" },
            ].map(({ label, key, required, type }) => (
              <div key={key}>
                <label className="block text-xs font-medium text-gray-400 mb-1">{label}</label>
                <input
                  required={required}
                  type={type}
                  min={type === "number" ? 0 : undefined}
                  step={type === "number" ? "0.01" : undefined}
                  className="w-full bg-[#0d1117] border border-[#30363d] rounded px-3 py-2 text-white text-sm outline-none focus:border-[#FF9900] transition-colors"
                  value={form[key as keyof FormData] as string}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                />
              </div>
            ))}
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1">Category *</label>
              <select required className="w-full bg-[#0d1117] border border-[#30363d] rounded px-3 py-2 text-white text-sm outline-none focus:border-[#FF9900]" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                {CATS.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-gray-400 mb-1">Image URL *</label>
              <input required className="w-full bg-[#0d1117] border border-[#30363d] rounded px-3 py-2 text-white text-sm outline-none focus:border-[#FF9900]" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} placeholder="https://..." />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-gray-400 mb-1">Amazon Affiliate Link *</label>
              <input required className="w-full bg-[#0d1117] border border-[#30363d] rounded px-3 py-2 text-white text-sm outline-none focus:border-[#FF9900]" value={form.amazonLink} onChange={(e) => setForm({ ...form, amazonLink: e.target.value })} placeholder="https://amazon.com/dp/..." />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-gray-400 mb-1">AliExpress Affiliate Link</label>
              <input className="w-full bg-[#0d1117] border border-[#30363d] rounded px-3 py-2 text-white text-sm outline-none focus:border-[#FF9900]" value={form.aliexpressLink} onChange={(e) => setForm({ ...form, aliexpressLink: e.target.value })} placeholder="https://aliexpress.com/..." />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-gray-400 mb-1">Description</label>
              <textarea className="w-full bg-[#0d1117] border border-[#30363d] rounded px-3 py-2 text-white text-sm outline-none focus:border-[#FF9900]" rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1">Badge</label>
              <select className="w-full bg-[#0d1117] border border-[#30363d] rounded px-3 py-2 text-white text-sm outline-none focus:border-[#FF9900]" value={form.badge} onChange={(e) => setForm({ ...form, badge: e.target.value })}>
                {BADGES.map((b) => <option key={b} value={b}>{b || "None"}</option>)}
              </select>
            </div>
            <div className="flex items-center gap-2 pt-5">
              <input type="checkbox" id="featured" className="accent-[#FF9900] w-4 h-4" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} />
              <label htmlFor="featured" className="text-sm text-gray-300 cursor-pointer">Featured Product</label>
            </div>
          </div>

          <div className="border-t border-[#30363d] pt-4 mb-4">
            <h3 className="text-sm font-semibold text-gray-300 mb-3">Specifications</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[["Display", "display"], ["Processor", "processor"], ["RAM", "ram"], ["Storage", "storage"], ["Battery", "battery"], ["Camera", "camera"], ["OS", "os"]].map(([label, key]) => (
                <div key={key}>
                  <label className="block text-xs font-medium text-gray-500 mb-1">{label}</label>
                  <input className="w-full bg-[#0d1117] border border-[#30363d] rounded px-2 py-1.5 text-white text-sm outline-none focus:border-[#FF9900]" value={form[key as keyof FormData] as string} onChange={(e) => setForm({ ...form, [key]: e.target.value })} placeholder={label} />
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-2">
            <button type="submit" disabled={createProduct.isPending || updateProduct.isPending} className="px-5 py-2 bg-[#FF9900] text-black rounded font-medium hover:bg-[#e88a00] disabled:opacity-60 transition-colors text-sm">
              {editId ? "Update Product" : "Create Product"}
            </button>
            <button type="button" onClick={resetForm} className="px-4 py-2 border border-[#30363d] rounded text-sm text-gray-400 hover:text-white hover:border-gray-500 transition-colors">
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Table */}
      <div className="bg-[#161b22] rounded-lg border border-[#30363d] overflow-hidden">
        <div className="px-4 py-3 border-b border-[#30363d] flex items-center justify-between">
          <h2 className="font-semibold text-white text-sm">All Products ({data?.total ?? 0})</h2>
        </div>
        {isLoading ? (
          <div className="text-center py-8 text-gray-500 text-sm">Loading products...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#30363d] text-left">
                  {["Product", "Category", "Price", "Rating", "Clicks", "Actions"].map((h) => (
                    <th key={h} className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(data?.products ?? []).map((p) => (
                  <tr key={p.id} className="border-b border-[#21262d] hover:bg-white/2 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img src={p.imageUrl} alt={p.name} className="w-10 h-10 object-contain rounded border border-[#30363d] bg-[#0d1117]" onError={(e) => { (e.target as HTMLImageElement).src = "https://placehold.co/40x40/0d1117/555?text=?"; }} />
                        <div>
                          <div className="font-medium text-white line-clamp-1 max-w-xs">{p.name}</div>
                          <div className="text-xs text-gray-500">{p.brand}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-400 capitalize">{p.category}</td>
                    <td className="px-4 py-3 font-medium text-white">${p.price.toLocaleString()}</td>
                    <td className="px-4 py-3 text-[#FF9900]">{"★".repeat(Math.round(p.rating))} <span className="text-gray-400">{p.rating.toFixed(1)}</span></td>
                    <td className="px-4 py-3 text-gray-400">{p.clickCount}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1.5">
                        <button onClick={() => handleEdit(p)} className="text-xs px-2.5 py-1 border border-[#30363d] rounded hover:border-blue-500 hover:text-blue-400 text-gray-400 transition-colors">Edit</button>
                        <button onClick={() => handleDelete(p.id, p.name)} className="text-xs px-2.5 py-1 border border-[#30363d] rounded hover:border-red-500 hover:text-red-400 text-gray-400 transition-colors">Delete</button>
                        <a href={`/product/${p.id}`} target="_blank" rel="noopener noreferrer" className="text-xs px-2.5 py-1 border border-[#30363d] rounded hover:border-green-500 hover:text-green-400 text-gray-400 transition-colors">View</a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
