import pytest
from app.quantum_engine.kernel_module_010 import QuantumOptimizationKernel010

def test_kernel_hamiltonian_construction_010():
    kernel = QuantumOptimizationKernel010("test-cluster-010")
    dist_matrix = [
        [0.0, 15.2, 35.8],
        [15.2, 0.0, 22.4],
        [35.8, 22.4, 0.0]
    ]
    res = kernel.construct_cost_hamiltonian(dist_matrix)
    assert res["qubit_count"] == 3
    assert res["terms_count"] == 3
    assert res["is_hermitian"] is True
    assert res["base_energy"] > 0.0

def test_kernel_circuit_execution_010():
    kernel = QuantumOptimizationKernel010("test-cluster-010")
    gammas = [0.25, 0.50]
    betas = [0.75, 0.35]
    res = kernel.execute_variational_circuit(gammas, betas, shots=2048)
    assert res["shots"] == 2048
    assert res["layers"] == 2
    assert isinstance(res["expectation_value"], float)
    assert len(res["optimal_bitstring"]) == 16
