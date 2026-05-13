import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Select from 'react-select';
import { INPUT } from "../Auth/config";
import { InputUsuarioStandard } from '../components/input/elementos';
import { UseCustomHonorarios } from "../hooks/HookCustomHonorarios";
import { useTramites } from "../hooks/HookCustomTramites";
import { faInfoCircle } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const FormularioHonorario = () => {
    const { id } = useParams(); // id_tramite (nuevo) | id (editar)
    const isEdit = Boolean(id);
    const navigate = useNavigate();

    const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

    const {
        estados,
        setters,
        handleGuardar,
        cargarHonorarioPorId,
        cargando,
    } = UseCustomHonorarios();

    const { tramitesFiltrados } = useTramites();

    // 1. Efecto para EDICIÓN
    useEffect(() => {
        if (isEdit && id && UUID_REGEX.test(id)) {
            cargarHonorarioPorId(id);
        }
    }, [id, isEdit]);


    const opcionesPago = [
        { value: 'Efectivo', label: 'EFECTIVO' },
        { value: 'Transferencia', label: 'TRANSFERENCIA' },
        { value: 'Depósito', label: 'DEPÓSITO' },
        { value: 'Cheque', label: 'CHEQUE' },
    ];

    return (
        <main className="login-wrapper d-flex align-items-center justify-content-center py-5" style={{ minHeight: '100vh', background: '#F8FAFC' }}>

            <section className="container">
                <div className="row justify-content-center">
                    <div className="login-card shadow-banking border-0 bg-white" style={{ borderRadius: '24px', overflow: 'hidden' }}>

                        <div className="p-4 text-center cabecera-formulario">
                            <h2 className="h4 fw-bold m-0 text-uppercase tracking-wider">
                                {id ? 'Actualizar Honorario' : 'Registrar Honorario'}
                            </h2>
                        </div>

                        {/* Info del Trámite */}
                        <div className="p-4 p-md-5">
                            <form className="row g-3" onSubmit={(e) => handleGuardar(e, isEdit)}>
                                <div className="col-12 mb-2">
                                    <span className="badge bg-light text-primary p-2 px-3 rounded-pill">
                                        <FontAwesomeIcon icon={faInfoCircle} className="me-2" />
                                        Datos de Honorario
                                    </span>
                                </div>

                                {/* MONTO */}
                                <div className="col-md-4">
                                    <InputUsuarioStandard
                                        estado={estados.monto}
                                        cambiarEstado={setters.setMonto}
                                        tipo='number'
                                        name='monto'
                                        etiqueta={'Monto Honorario (Bs) '}
                                        placeholder="0.00"
                                        ExpresionRegular={INPUT.NUMEROS_MONEY}
                                    />
                                </div>

                                {/* TIPO PAGO */}
                                <div className="col-md-4">
                                    <label className="hospital-label w-100 mb-2">
                                        Método de Pago<span style={{ color: 'red' }}>*</span>
                                    </label>
                                    <Select
                                        name='tipo_pago'
                                        placeholder={'Seleccione...'}
                                        onChange={(e) => setters.setTipoPago({ campo: e.value, valido: 'true' })}
                                        options={opcionesPago}
                                        value={opcionesPago.find(opt => opt.value === estados.tipoPago.campo) || null}
                                        isSearchable={false}
                                        styles={{
                                            control: (base) => ({
                                                ...base,
                                                borderRadius: '8px',
                                                minHeight: '45px',
                                                borderColor: estados.tipoPago.valido === 'true' ? '#0d6efd' : '#dee2e6',
                                            })
                                        }}
                                    />
                                </div>
                                <div className="col-md-4">
                                    <InputUsuarioStandard
                                        estado={estados.fechaIngreso}
                                        cambiarEstado={setters.setFechaIngreso}
                                        tipo='date'
                                        name='fecha_ingreso'
                                        etiqueta={'Fecha de Cobro '}
                                    />
                                </div>
                                <div className="col-12">
                                    <label className="hospital-label w-100 mb-2">
                                        Trámite<span style={{ color: 'red' }}>*</span>
                                    </label>
                                    <Select
                                        placeholder={'Seleccione...'}
                                        onChange={(e) => setters.setIdTramite({ campo: e.value, valido: 'true' })}

                                        options={tramitesFiltrados}
                                        // Usamos .find asegurándonos de que ambos valores existan y coincidan
                                        value={
                                            tramitesFiltrados.find(opt => String(opt.value) === String(estados.idTramite.campo)) || null
                                        }
                                        isSearchable={true}
                                        isClearable={true}
                                        styles={{

                                            control: (base) => ({
                                                ...base,
                                                borderRadius: '8px',
                                                minHeight: '45px',
                                            })
                                        }}
                                    />
                                </div>
                                {/* FECHA */}


                                {/* DESCRIPCIÓN */}
                                <div className="col-12">
                                    <InputUsuarioStandard
                                        estado={estados.descripcion}
                                        cambiarEstado={setters.setDescripcion}
                                        tipo='textarea'
                                        name='descripcion'
                                        etiqueta={'Descripción del Servicio '}
                                        placeholder="Ej: Elaboración de memorial, Asesoría legal, Honorarios éxito, etc."
                                    />
                                </div>

                                {/* ACCIONES */}
                               <div className="col-12 d-flex flex-column flex-md-row justify-content-end gap-3 mt-5 pt-4 border-top">
                                        <button
                                            type="button"
                                            className="btn btn-banking-cancel order-2 order-md-1"
                                            onClick={() => window.history.back()}
                                        >
                                            CANCELAR
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={cargando}
                                            className={`btn ${id ? 'btn-banking-blue' : 'btn-banking-gold'} order-1 order-md-2 px-5`}
                                        >
                                            {/* <FontAwesomeIcon icon={faCheckCircle} className="me-2" /> */}
                                            <span>              {id ? 'ACTUALIZAR' : ' REGISTRAR'}</span>
                                        </button>
                                    </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </main >
    );
};

export default FormularioHonorario;