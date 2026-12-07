const asyncHandler = require('express-async-handler');
const Contact = require('../models/contactModel');

const getAllContacts = asyncHandler(async (req, res) => {
	const contacts = await Contact.find();
	//res.status(200).send(contacts);
	res.render("index.ejs", {contacts : contacts})
});

const addContactForm = (req, res) => {
	res.render("add.ejs");
}


const createContact = asyncHandler(async (req, res) => {
	const { name, email, phone } = req.body;
	if(!name || !email || !phone) {
		res.status(400);
		throw new Error('Please provide name, email, and phone');
	}
	const contact = await Contact.create({
		name,
		email,
		phone
	});
	//res.status(201).send(contact);
	res.redirect("/contacts");
});

const getContact = asyncHandler(async (req, res) => {
	const contact = await Contact.findById(req.params.id);
	if(!contact) {
		res.status(404);
		throw new Error('Contact not found');
	}
	res.status(200).json(contact);
});

const updateContact = asyncHandler(async (req, res) => {
	const contact = await Contact.findById(req.params.id);
	if(!contact) {
		res.status(404);
		throw new Error('Contact not found');
	}
	const updatedContact = await Contact.findByIdAndUpdate(req.params.id, req.body, { new: true });
	res.status(200).json(updatedContact);
});

const deleteContact = asyncHandler(async (req, res) => {
	const contact = await Contact.findById(req.params.id);
	if(!contact) {
		res.status(404);
		throw new Error('Contact not found');
	}
	await Contact.findByIdAndDelete(req.params.id);
	//res.status(200).json({ message: 'Contact deleted' });
	res.redirect("/contacts");
});

module.exports = {
	getAllContacts,
	addContactForm,
	createContact,
	getContact,
	updateContact,
	deleteContact
};