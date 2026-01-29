<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\ProdukController;

Route::redirect('/', '/produk');
Route::resource('produk',ProdukController::class)->except('show');

