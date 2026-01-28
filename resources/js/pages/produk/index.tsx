import { router, usePage } from '@inertiajs/react';
import Swal from 'sweetalert2';
import { useEffect } from 'react';

export default function Produk({ produk, kategori, status }: any) {
    const { flash }: any = usePage().props;

    useEffect(() => {
        if (flash?.success) {
            Swal.fire('Berhasil', flash.success, 'success');
        }
    }, [flash]);

    const handleDelete = (id: number) => {
        Swal.fire({
            title: 'Yakin?',
            text: 'Produk akan dihapus permanen',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Hapus',
        }).then((res) => {
            if (res.isConfirmed) {
                router.delete(route('produk.destroy', id));
            }
        });
    };

    const handleSubmit = (e: any) => {
        e.preventDefault();
        const form = e.target;

        router.post(route('produk.store'), {
            nama_produk: form.nama_produk.value,
            harga: form.harga.value,
            kategori_id: form.kategori_id.value,
            status_id: form.status_id.value,
        });

        form.reset();
    };

    return (
        <div>
            <h1>Produk Bisa Dijual</h1>

            {/* FORM TAMBAH */}
            <form onSubmit={handleSubmit}>
                <input name="nama_produk" placeholder="Nama produk" required />
                <input name="harga" type="number" placeholder="Harga" required />

                <select name="kategori_id">
                    {kategori.map((k: any) => (
                        <option key={k.id} value={k.id}>
                            {k.nama_kategori}
                        </option>
                    ))}
                </select>

                <select name="status_id">
                    {status.map((s: any) => (
                        <option key={s.id} value={s.id}>
                            {s.nama_status}
                        </option>
                    ))}
                </select>

                <button type="submit">Tambah</button>
            </form>

            {/* LIST */}
            <table border={1}>
                <thead>
                    <tr>
                        <th>Nama</th>
                        <th>Harga</th>
                        <th>Kategori</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {produk.map((p: any) => (
                        <tr key={p.id}>
                            <td>{p.nama_produk}</td>
                            <td>{p.harga}</td>
                            <td>{p.kategori.nama_kategori}</td>
                            <td>
                                <button onClick={() => handleDelete(p.id)}>Hapus</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
