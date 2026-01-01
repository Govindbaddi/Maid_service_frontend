


import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Table, Button, Row, Col, Form, Modal } from "react-bootstrap";
import { PencilSquare, Trash, PersonCircle } from "react-bootstrap-icons";
import { listMaid, deleteMaid, updateMaid } from "../../services/MaidServices";
import "./MaidAccounts.css";

const MaidAccounts = () => {
  const [maids, setMaids] = useState([]);
  const navigator = useNavigate();
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingMaid, setEditingMaid] = useState(null);
  const [formState, setFormState] = useState({
    name: "",
    mobilenumber: "",
    skills: "",
    pincode: "",
    charges: "",
    experience: "",
    aadhar: "",
  });

  useEffect(() => {
    getAllMaids();
  }, []);

  function getAllMaids() {
    listMaid()
      .then((response) => {
        // add default status if not present
        const updatedData = response.data.map((maid) => ({
          ...maid,
          status: maid.status || "pending",
        }));
        setMaids(updatedData);
      })
      .catch((error) => {
        console.error(error);
      });
  }

  function handleCreateMaid() {
    navigator("/create-maid");
  }

  function removeMaid(id) {
    deleteMaid(id)
      .then(() => {
        getAllMaids();
      })
      .catch((error) => {
        console.error(error);
      });
  }

  function openEditModal(maid) {
    setEditingMaid(maid);
    setFormState({
      name: maid.name || "",
      mobilenumber: maid.mobilenumber || "",
      skills: maid.skills || "",
      pincode: maid.pincode || "",
      charges: maid.charges || "",
      experience: maid.experience || "",
      aadhar: maid.aadhar || "",
    });
    setShowEditModal(true);
  }

  function closeEditModal() {
    setShowEditModal(false);
    setEditingMaid(null);
  }

  function handleFormChange(e) {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  }

  function saveEditedMaid() {
    if (!editingMaid) return;
    const payload = { ...editingMaid, ...formState };
    updateMaid(editingMaid.id, payload)
      .then(() => {
        getAllMaids();
        closeEditModal();
      })
      .catch((err) => console.error(err));
  }

  // ✅ APPROVE
  function handleApprove(id) {
    setMaids((prev) =>
      prev.map((maid) =>
        maid.id === id ? { ...maid, status: "approved" } : maid
      )
    );
  }
  // ❌ REJECT
  function handleReject(id) {
    setMaids((prev) =>
      prev.map((maid) =>
        maid.id === id ? { ...maid, status: "rejected" } : maid
      )
    );
  }

  return (
    <div className="container">
      <div className="maid-header-container d-flex justify-content-between align-items-center" style={{ marginTop: 20, marginBottom: 12 }}>
        <h2 className="mb-0">Create Maid Account</h2>
        <Button className="create-btn" onClick={handleCreateMaid}>
          Create New Maid Account
        </Button>
      </div>

      <div className="table-responsive">
        <Table
          striped
          bordered
          hover
          responsive="sm"
          size="sm"
          className="maid-table mb-0"
        >
              <thead>
                <tr>
                  <th>Id</th>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Skills</th>
                  <th>Pincode</th>
                  <th>Charges</th>
                  <th>Experience</th>
                  <th>Aadhar</th>
                  <th>Action</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {maids.map((maid) => (
                  <tr key={maid.id}>
          {/* React-Bootstrap Modal */}
          <Modal show={showEditModal} onHide={closeEditModal} centered className="edit-maid-modal">
            <Modal.Header closeButton>
              <Modal.Title>Update Maid Account</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Form>
                <Form.Group className="mb-3" controlId="formName">
                  <Form.Label>Name</Form.Label>
                  <Form.Control type="text" name="name" value={formState.name} onChange={handleFormChange} />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formPhone">
                  <Form.Label>Phone</Form.Label>
                  <Form.Control type="text" name="mobilenumber" value={formState.mobilenumber} onChange={handleFormChange} />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formPincode">
                  <Form.Label>Pincode</Form.Label>
                  <Form.Control type="text" name="pincode" value={formState.pincode} onChange={handleFormChange} />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formSkills">
                  <Form.Label>Skills</Form.Label>
                  <Form.Control type="text" name="skills" value={formState.skills} onChange={handleFormChange} />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formCharges">
                  <Form.Label>Charges</Form.Label>
                  <Form.Control type="text" name="charges" value={formState.charges} onChange={handleFormChange} />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formExperience">
                  <Form.Label>Experience</Form.Label>
                  <Form.Control type="text" name="experience" value={formState.experience} onChange={handleFormChange} />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formAadhar">
                  <Form.Label>Aadhar</Form.Label>
                  <Form.Control type="text" name="aadhar" value={formState.aadhar} onChange={handleFormChange} />
                </Form.Group>
              </Form>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="danger" onClick={closeEditModal}>Cancel</Button>
              <Button variant="primary" onClick={saveEditedMaid}>Save</Button>
            </Modal.Footer>
          </Modal>
                      <td>{maid.id}</td>
                      <td className="name-col">
                        <div className="d-flex align-items-center gap-2">
                          <div>
                            <div className="fw-bold">{maid.name}</div>
                          </div>
                        </div>
                      </td>
                      <td>{maid.mobilenumber}</td>
                    <td>{maid.skills}</td>
                    <td>{maid.pincode}</td>
                    <td>{maid.charges}</td>
                    <td>{maid.experience}</td>
                    <td>{maid.aadhar}</td>

                    {/* ACTION */}
                    <td>
                      <div className="d-flex gap-2">
                          <Button variant="outline-primary" size="sm" className="action-btn" onClick={(e) => { console.log('edit-click', maid.id); openEditModal(maid); }} aria-label="edit">
                            <PencilSquare />
                          </Button>
                        <Button variant="outline-danger" size="sm" className="action-btn" onClick={() => removeMaid(maid.id)} aria-label="delete">
                         <Trash />
                        </Button>
                      </div>
                      {/* Debug: show modal state */}
                      <div style={{position: 'fixed', right: 12, bottom: 12, background: '#fff', padding: '6px 8px', borderRadius: 6, boxShadow: '0 1px 4px rgba(0,0,0,0.12)'}}>
                        Modal open: {String(showEditModal)}
                      </div>
                    </td>

                    {/* STATUS */}
                    <td>
                      {maid.status === "pending" ? (
                        <div className="d-flex gap-2 flex-column flex-sm-row">
                          <Button
                            variant="success"
                            size="sm"
                            onClick={() => handleApprove(maid.id)}
                          >
                            Approve
                          </Button>
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => handleReject(maid.id)}
                          >
                            Reject
                          </Button>
                        </div>
                      ) : maid.status === "approved" ? (
                        <span className="text-success fw-bold">Approved</span>
                      ) : (
                        <span className="text-danger fw-bold">Rejected</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </div>
      

  );
};

export default MaidAccounts;
