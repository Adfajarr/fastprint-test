import { router } from '@inertiajs/react';
import { Pencil, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import Swal from 'sweetalert2';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/sonner';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import CreateProduct from './createProduct';
import EditProduct from './editProduct';

export default function Produk({ produk, kategori, status }: any) {
    const [editProduk, setEditProduk] = useState(null);

    const handleDelete = (id: number) => {
        Swal.fire({
            title: 'Yakin hapus?',
            text: 'Data tidak bisa dikembalikan',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Ya, hapus',
            cancelButtonText: 'Batal',
        }).then((res) => {
            if (res.isConfirmed) {
                router.delete(`/produk/${id}`, {
                    onSuccess: () => {
                        toast.success('Produk berhasil dihapus');
                    },
                    onError: () => {
                        toast.error('Produk gagal dihapus');
                    },
                });
            }
        });
    };

    return (
        <div className="space-y-6 p-6">
            <Toaster richColors />
            {/* HEADER */}
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-800">Produk Bisa Dijual</h1>

                <CreateProduct kategori={kategori} status={status} />
            </div>

            {/* TABLE CARD */}
            <div className="rounded-xl border bg-white shadow-sm">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-slate-100">
                            <TableHead>Nama Produk</TableHead>
                            <TableHead>Harga</TableHead>
                            <TableHead>Kategori</TableHead>
                            <TableHead className="text-right">Aksi</TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {produk.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={4} className="py-6 text-center text-slate-500">
                                    Tidak ada produk
                                </TableCell>
                            </TableRow>
                        )}

                        {produk.map((item: any) => (
                            <TableRow key={item.id} className="hover:bg-slate-50">
                                <TableCell className="font-medium">{item.nama_produk}</TableCell>

                                <TableCell className="text-slate-700">Rp {item.harga}</TableCell>

                                <TableCell>
                                    <span className="rounded-full bg-blue-100 px-2 py-1 text-xs text-blue-700">{item.kategori.nama_kategori}</span>
                                </TableCell>

                                <TableCell className="space-x-2 text-right">
                                    <Button
                                        size="sm"
                                        className="gap-1 bg-yellow-400 text-black hover:bg-yellow-500"
                                        onClick={() => setEditProduk(item)}
                                    >
                                        <Pencil className="h-4 w-4" />
                                        Edit
                                    </Button>

                                    <Button size="sm" className="gap-1 bg-red-500 text-white hover:bg-red-600" onClick={() => handleDelete(item.id)}>
                                        <Trash2 className="h-4 w-4" />
                                        Hapus
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            {/* EDIT DIALOG */}
            <EditProduct produk={editProduk} kategori={kategori} status={status} onClose={() => setEditProduk(null)} />
        </div>
    );
}
