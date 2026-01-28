<?php

namespace App\Http\Controllers;

use App\Models\Kategori;
use App\Models\Produk;
use App\Models\Status;
use Inertia\Inertia;
use Illuminate\Http\Request;

class ProdukController extends Controller
{
    public function index()
    {
       return Inertia::render('produk/index', [
           'produk' => Produk::with(['kategori','status'])
           ->whereHas('status', fn($query) => 
               $query->where('nama_status', 'Bisa Dijual')
           )->get(),
           'kategori'=> Kategori::all(),
           'status'=> Status::all(),
       ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama_produk' => 'required|string|max:255',
            'harga'       => 'required|numeric',
            'kategori_id' => 'required|exists:kategori,id',
            'status_id'   => 'required|exists:status,id',
        ]);

        Produk::create($validated);

        return redirect()->back()->with('success', 'Produk berhasil ditambahkan');
    }

    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'nama_produk' => 'required|string|max:255',
            'harga'       => 'required|numeric',
            'kategori_id' => 'required|exists:kategori,id',
            'status_id'   => 'required|exists:status,id',
        ]);

        Produk::findOrFail($id)->update($validated);

        return redirect()->back()->with('success', 'Produk berhasil diupdate');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        Produk::findOrFail($id)->delete();

        return redirect()->back()->with('success', 'Produk berhasil dihapus');
    }
}
